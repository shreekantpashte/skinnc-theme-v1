import { createFileRoute, useRouter, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { loginAdminFn, getSessionFn } from "../server/auth";

export const Route = createFileRoute("/admin/login")({
  beforeLoad: async () => {
    // If already authenticated, redirect immediately
    const session = await getSessionFn();
    if (session.isAuthenticated) {
      throw redirect({ to: '/admin/dashboard' });
    }
  },
  head: () => ({
    meta: [{ title: "Admin Login — SkinnĆ" }],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      await loginAdminFn({ data: { email, password } });
      window.location.href = "/admin/dashboard";
    } catch (err: any) {
      setError(err.message || "Invalid credentials");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3EEE6] flex items-center justify-center py-12 px-6">
      <div className="max-w-md w-full bg-[#F9F6F0] p-8 md:p-10 border border-[#D5CCBF]/60 rounded-md shadow-sm">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl text-[#3E3028] mb-2 tracking-tight">Admin Portal</h1>
          <p className="text-[#A49688] text-[0.7rem] uppercase tracking-[0.2em] font-medium">SkinnĆ Aesthetics Clinic</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-[0.85rem] rounded-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.75rem] uppercase tracking-[0.1em] text-[#66574D] font-medium">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              className="w-full bg-white border border-[#D5CCBF] px-4 py-3 text-[#3E3028] text-[0.95rem] focus:outline-none focus:border-[#A49688] transition-colors"
              placeholder="admin@skinnc.in"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[0.75rem] uppercase tracking-[0.1em] text-[#66574D] font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              className="w-full bg-white border border-[#D5CCBF] px-4 py-3 text-[#3E3028] text-[0.95rem] focus:outline-none focus:border-[#A49688] transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 bg-[#3E3028] text-[#F9F6F0] py-3.5 text-[0.8rem] uppercase tracking-[0.15em] font-medium hover:bg-[#6A5145] transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? "Authenticating..." : "Login to Dashboard"}
          </button>
        </form>
      </div>
    </div>
  );
}
