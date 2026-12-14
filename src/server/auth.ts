import { createServerFn } from "@tanstack/react-start";
import { setCookie, getCookie, deleteCookie } from "@tanstack/react-start/server";
import { z } from "zod";
import * as crypto from "node:crypto";

const SESSION_COOKIE_NAME = "skinnc_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 24; // 24 hours

// Validate environment variables safely
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Required environment variable ${name} is missing.`);
  }
  return value;
}

// In memory basic rate limiting for login attempts
const loginAttempts = new Map<string, { count: number; timestamp: number }>();

// Password verification using scrypt
// Expects ADMIN_PASSWORD_HASH in the format "salt:scryptHexHash"
function verifyPassword(password: string, storedHashLine: string): boolean {
  try {
    const parts = storedHashLine.split(':');
    if (parts.length !== 2) return false;
    const salt = parts[0];
    const storedHash = parts[1];

    // Using scrypt sync for simplicity in server fn
    const derivedKey = crypto.scryptSync(password, salt as string, 64).toString('hex');

    return crypto.timingSafeEqual(
      Buffer.from(derivedKey.padStart(128, '0')),
      Buffer.from((storedHash as string).padStart(128, '0'))
    );
  } catch {
    return false;
  }
}

// Sign a session payload to prevent tampering
function signSession(payload: string, secret: string): string {
  const hmac = crypto.createHmac('sha256', secret);
  hmac.update(payload);
  const signature = hmac.digest('base64url');
  return `${payload}.${signature}`;
}

// Verify a signed session payload
function verifySession(signedSession: string, secret: string): string | null {
  const parts = signedSession.split('.');
  if (parts.length !== 2) return null;
  const payload = parts[0] as string;
  const signature = parts[1] as string;

  const expectedSignaturePart = signSession(payload, secret).split('.')[1];
  const expectedSignature = expectedSignaturePart as string;

  try {
    const isValid = crypto.timingSafeEqual(
      Buffer.from(signature.padStart(64, '0')),
      Buffer.from(expectedSignature.padStart(64, '0'))
    );
    return isValid ? payload : null;
  } catch {
    return null;
  }
}

export const loginAdminFn = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z.object({
      email: z.string().email(),
      password: z.string().min(1)
    }).parse(data)
  )
  .handler(async ({ data }) => {
    // Basic Rate Limiting
    const now = Date.now();
    const clientIP = "unknown-client";
    const record = loginAttempts.get(clientIP) || { count: 0, timestamp: now };

    if (now - record.timestamp < 60000 && record.count > 5) {
      throw new Error("Too many login attempts. Please try again later.");
    }

    if (now - record.timestamp >= 60000) {
      record.count = 0;
      record.timestamp = now;
    }

    record.count++;
    loginAttempts.set(clientIP, record);

    // Load secrets safely at runtime
    let adminEmail, adminHash, sessionSecret;
    try {
      adminEmail = requireEnv('ADMIN_EMAIL');
      console.log("SERVER ENV ADMIN_EMAIL:", adminEmail);
      console.log("SERVER ENV ADMIN_PASSWORD_HASH:", adminHash);
      adminHash = requireEnv('ADMIN_PASSWORD_HASH');
      sessionSecret = requireEnv('SESSION_SECRET');
    } catch (e: any) {
      console.error(e.message);
      throw new Error("Server configuration error");
    }

    if (data.email.toLowerCase() !== adminEmail.toLowerCase()) {
       throw new Error("Invalid credentials");
    }

    const isValidPassword = verifyPassword(data.password, adminHash);
    if (!isValidPassword) {
      throw new Error("Invalid credentials");
    }

    // Success - Create Authenticated Session
    // We sign the session using SESSION_SECRET
    const sessionPayload = Buffer.from(JSON.stringify({
      email: adminEmail,
      iat: Date.now(),
      exp: Date.now() + (SESSION_MAX_AGE * 1000)
    })).toString('base64url');

    const signedSession = signSession(sessionPayload, sessionSecret);

    setCookie(SESSION_COOKIE_NAME, signedSession, {
      httpOnly: true,
      secure: process.env['NODE_ENV'] === "production",
      sameSite: "lax",
      maxAge: SESSION_MAX_AGE,
      path: "/",
    });

    // Reset rate limits on success
    loginAttempts.delete(clientIP);

    return { success: true };
  });

export const logoutAdminFn = createServerFn({ method: "POST" })
  .handler(async () => {
    deleteCookie(SESSION_COOKIE_NAME, { path: "/" });
    return { success: true };
  });

export const getSessionFn = createServerFn({ method: "GET" })
  .handler(async () => {
    const sessionCookie = getCookie(SESSION_COOKIE_NAME);
    if (!sessionCookie) {
      return { isAuthenticated: false, user: null };
    }

    let sessionSecret;
    try {
      sessionSecret = requireEnv('SESSION_SECRET');
    } catch {
      return { isAuthenticated: false, user: null };
    }

    const payloadBase64 = verifySession(sessionCookie, sessionSecret);
    if (!payloadBase64) {
      return { isAuthenticated: false, user: null };
    }

    try {
      const payload = JSON.parse(Buffer.from(payloadBase64, 'base64url').toString('utf-8'));

      // Check expiration
      if (payload.exp && payload.exp < Date.now()) {
        return { isAuthenticated: false, user: null };
      }

      return {
        isAuthenticated: true,
        user: { email: payload.email, role: "admin" }
      };
    } catch {
      return { isAuthenticated: false, user: null };
    }
  });