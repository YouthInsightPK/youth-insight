"use client";

import { useActionState } from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { registerUser, type RegisterResult } from "../actions";

export function AdminSetupForm() {
  const [state, action, pending] = useActionState<RegisterResult | null, FormData>(
    registerUser,
    null,
  );

  if (state?.ok) {
    return (
      <div className="text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-brand-700">
          SuperAdmin account created
        </h1>
        <p className="mt-2 text-sm text-muted">
          Your account is active. Log in to open the admin portal, where you can
          create any further Admins and SuperAdmins.
        </p>
        <Link href="/login" className="btn-accent mt-6 inline-flex">
          Log in
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 text-brand-600">
        <ShieldCheck className="h-5 w-5" />
        <h1 className="text-2xl font-bold text-brand-700">Administrator setup</h1>
      </div>
      <p className="mt-1.5 text-sm text-muted">
        One-time setup for the first SuperAdmin. This only works for an approved
        administrator email and is disabled once the account exists.
      </p>

      <form action={action} className="mt-6 space-y-4">
        <input type="hidden" name="role" value="volunteer" />
        <input type="hidden" name="admin_setup" value="1" />

        <div>
          <label htmlFor="full_name" className="label">
            Full name <span className="text-accent-500">*</span>
          </label>
          <input id="full_name" name="full_name" required className="input" placeholder="e.g. Ali Hassan" />
        </div>
        <div>
          <label htmlFor="email" className="label">
            Email <span className="text-accent-500">*</span>
          </label>
          <input id="email" name="email" type="email" required className="input" placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor="password" className="label">
            Password <span className="text-accent-500">*</span>
          </label>
          <input id="password" name="password" type="password" required className="input" placeholder="At least 6 characters" />
        </div>

        {state && !state.ok && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
        )}

        <button type="submit" disabled={pending} className="btn-accent w-full text-base">
          {pending ? "Creating…" : "Create SuperAdmin account"}
        </button>

        <p className="text-center text-sm text-muted">
          Already set up?{" "}
          <Link href="/login" className="font-semibold text-brand-600 underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
