import { createServerFn } from "@tanstack/react-start";
import { executeQuery } from "./db";
import { getSessionFn } from "./auth";
import { z } from "zod";

export const getEnquiriesFn = createServerFn({ method: "GET" })
  .handler(async () => {
    // Highly Secure Server-Side Authorization Guard
    const session = await getSessionFn();
    if (!session || !session.isAuthenticated) {
      throw new Error("Unauthorized");
    }

    const sql = `
      SELECT
        id,
        enquiry_number,
        name,
        mobile,
        email,
        concern,
        message,
        source,
        status,
        next_follow_up_at,
        created_at
      FROM enquiries
      ORDER BY created_at DESC
    `;

    const results = await executeQuery(sql);

    // Typecast or format dates before sending as JSON
    return results.map((row) => ({
      ...row,
      created_at: row.created_at ? new Date(row.created_at).toISOString() : null,
      next_follow_up_at: row.next_follow_up_at ? new Date(row.next_follow_up_at).toISOString() : null,
    }));
  });

export const getEnquiryNotesFn = createServerFn({ method: "GET" })
  .validator((data: unknown) => z.object({ enquiry_id: z.string().uuid() }).parse(data))
  .handler(async ({ data }) => {
    const session = await getSessionFn();
    if (!session || !session.isAuthenticated) {
      throw new Error("Unauthorized");
    }

    const sql = `
      SELECT id, note, created_by, created_at
      FROM enquiry_notes
      WHERE enquiry_id = $1
      ORDER BY created_at DESC
    `;
    const results = await executeQuery(sql, [data.enquiry_id]);

    return results.map((row) => ({
      ...row,
      created_at: row.created_at ? new Date(row.created_at).toISOString() : null,
    }));
  });

export const getFollowUpsFn = createServerFn({ method: "GET" })
  .validator((data: unknown) => z.object({ enquiry_id: z.string().uuid() }).parse(data))
  .handler(async ({ data }) => {
    const session = await getSessionFn();
    if (!session || !session.isAuthenticated) {
      throw new Error("Unauthorized");
    }

    const sql = `
      SELECT id, scheduled_at, type, status, notes, created_at, updated_at
      FROM follow_ups
      WHERE enquiry_id = $1
      ORDER BY created_at DESC
    `;
    const results = await executeQuery(sql, [data.enquiry_id]);

    return results.map((row) => ({
      ...row,
      scheduled_at: row.scheduled_at ? new Date(row.scheduled_at).toISOString() : null,
      created_at: row.created_at ? new Date(row.created_at).toISOString() : null,
      updated_at: row.updated_at ? new Date(row.updated_at).toISOString() : null,
    }));
  });

export const scheduleFollowUpFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => z.object({
    enquiry_id: z.string().uuid(),
    scheduled_at: z.string(),
    type: z.string().min(1),
    notes: z.string().optional()
  }).parse(data))
  .handler(async ({ data }) => {
    const session = await getSessionFn();
    if (!session || !session.isAuthenticated) {
      throw new Error("Unauthorized");
    }

    const sql = `
      INSERT INTO follow_ups (enquiry_id, scheduled_at, type, notes)
      VALUES ($1, $2, $3, $4)
      RETURNING id, scheduled_at, type, status, notes, created_at, updated_at;
    `;
    const results = await executeQuery(sql, [
      data.enquiry_id,
      data.scheduled_at,
      data.type,
      data.notes || null
    ]);

    if (!results || results.length === 0) {
      throw new Error("Failed to schedule follow-up");
    }

    // Update the next_follow_up_at on the enquiry
    await executeQuery(`
      UPDATE enquiries
      SET next_follow_up_at = $1
      WHERE id = $2 AND (next_follow_up_at IS NULL OR next_follow_up_at > $1)
    `, [data.scheduled_at, data.enquiry_id]);

    const newFup = results[0];
    return {
      ...newFup,
      scheduled_at: newFup.scheduled_at ? new Date(newFup.scheduled_at).toISOString() : null,
      created_at: newFup.created_at ? new Date(newFup.created_at).toISOString() : null,
      updated_at: newFup.updated_at ? new Date(newFup.updated_at).toISOString() : null,
    };
  });

export const updateFollowUpStatusFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => z.object({
    follow_up_id: z.string().uuid(),
    status: z.enum(['pending', 'completed', 'missed', 'cancelled'])
  }).parse(data))
  .handler(async ({ data }) => {
    const session = await getSessionFn();
    if (!session || !session.isAuthenticated) {
      throw new Error("Unauthorized");
    }

    const sql = `
      UPDATE follow_ups
      SET status = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2
      RETURNING id, scheduled_at, type, status, notes, created_at, updated_at;
    `;
    const results = await executeQuery(sql, [data.status, data.follow_up_id]);

    if (!results || results.length === 0) {
      throw new Error("Failed to update follow-up");
    }

    // Optional: if it was completed or cancelled, maybe we should clear the next_follow_up_at
    // But let's keep it simple.

    const updatedFup = results[0];
    return {
      ...updatedFup,
      scheduled_at: updatedFup.scheduled_at ? new Date(updatedFup.scheduled_at).toISOString() : null,
      created_at: updatedFup.created_at ? new Date(updatedFup.created_at).toISOString() : null,
      updated_at: updatedFup.updated_at ? new Date(updatedFup.updated_at).toISOString() : null,
    };
  });

export const addEnquiryNoteFn = createServerFn({ method: "POST" })
  .validator((data: unknown) => z.object({
    enquiry_id: z.string().uuid(),
    note: z.string().min(1, "Note cannot be empty")
  }).parse(data))
  .handler(async ({ data }) => {
    const session = await getSessionFn();
    if (!session || !session.isAuthenticated) {
      throw new Error("Unauthorized");
    }

    const sql = `
      INSERT INTO enquiry_notes (enquiry_id, note, created_by)
      VALUES ($1, $2, $3)
      RETURNING id, note, created_by, created_at;
    `;
    const results = await executeQuery(sql, [data.enquiry_id, data.note, session.user?.email || 'admin']);

    if (!results || results.length === 0) {
      throw new Error("Failed to add note");
    }

    const newNote = results[0];
    return {
      ...newNote,
      created_at: newNote.created_at ? new Date(newNote.created_at).toISOString() : null,
    };
  });
