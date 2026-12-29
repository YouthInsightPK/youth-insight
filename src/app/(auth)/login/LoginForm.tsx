"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogIn } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { MEMBERSHIP_ROLE_LABELS, type MembershipRole } from "@/lib/types";

const ROLES = Object.entries(MEMBERSHIP_ROLE_LABELS) as [MembershipRole, string][];

export function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState<MembershipRole>("volunteer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured()) {
      setError(
        "Login is not available yet — connect Supabase to enable accounts. See SETUP.md.",
      );
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { data, error: signErr } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (signErr || !data.user) {
      setError("Incorrect email or password.");
      setLoading(false);
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role, status, is_admin, is_super_admin, code_verified")
      .eq("id", data.user.id)
      .maybeSingle();

    const staff = profile?.is_admin || profile?.is_super_admin;

    // Honour the "Log in as?" selection for members (staff can log in regardless).
    if (profile && !staff && profile.role !== role) {
      await supabase.auth.signOut();
      setError(
        `This account is registered as ${MEMBERSHIP_ROLE_LABELS[profile.role as MembershipRole]}. Please select that role.`,
      );
      setLoading(false);
      return;
    }

    router.push(staff ? "/admin" : "/portal");
    router.refresh();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-700">Welcome back</h1>
      <p className="mt-1.5 text-sm text-muted">Log in to access your Youth Insight portal.</p>

      <form onSubmit={onSubmit} className="mt-6 space-y-5">
        <div>
          <span className="label">Log in as</span>
          <div className="flex flex-wrap gap-2">
            {ROLES.map(([value, label]) => (
              <button
                type="button"
                key={value}
                onClick={() => setRole(value)}
                className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                  role === value
                    ? "border-brand-500 bg-brand-500 text-white"
                    : "border-brand-200 text-ink hover:border-brand-300"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-xs text-muted">
            Admins &amp; SuperAdmins are routed to the admin portal automatically.
          </p>
        </div>

        <div>
          <label htmlFor="email" className="label">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            className="input"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="password" className="label">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            className="input"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}

        <button type="submit" disabled={loading} className="btn-accent w-full text-base">
          {loading ? "Logging in…" : (
            <>
              Log in <LogIn className="h-4 w-4" />
            </>
          )}
        </button>

        <p className="text-center text-sm text-muted">
          New to Youth Insight?{" "}
          <Link href="/signup" className="font-semibold text-brand-600 underline">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}
