"use client";

import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";
import { createStaffUser, type ActionResult } from "@/app/admin/actions";

export function CreateStaffForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    createStaffUser,
    null,
  );

  useEffect(() => {
    if (state?.ok) {
      formRef.current?.reset();
      router.refresh();
    }
  }, [state, router]);

  return (
    <div className="card p-6">
      <div className="flex items-center gap-2 text-brand-700">
        <UserPlus className="h-5 w-5" />
        <h2 className="text-lg font-bold">Create a staff account</h2>
      </div>
      <p className="mt-1 text-sm text-muted">
        Only SuperAdmins can create accounts. New staff can log in immediately
        with the password you set.
      </p>

      <form ref={formRef} action={action} className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="staff_name" className="label">
            Full name <span className="text-accent-500">*</span>
          </label>
          <input id="staff_name" name="full_name" required className="input" placeholder="e.g. Ayesha Khan" />
        </div>
        <div>
          <label htmlFor="staff_level" className="label">
            Access level <span className="text-accent-500">*</span>
          </label>
          <select id="staff_level" name="level" defaultValue="admin" className="input">
            <option value="admin">Admin - manage content &amp; members</option>
            <option value="superadmin">SuperAdmin - full access incl. roles</option>
          </select>
        </div>
        <div>
          <label htmlFor="staff_email" className="label">
            Email <span className="text-accent-500">*</span>
          </label>
          <input id="staff_email" name="email" type="email" required className="input" placeholder="person@example.com" />
        </div>
        <div>
          <label htmlFor="staff_password" className="label">
            Temporary password <span className="text-accent-500">*</span>
          </label>
          <input id="staff_password" name="password" type="text" required className="input" placeholder="At least 6 characters" />
        </div>

        <div className="sm:col-span-2">
          {state && !state.ok && (
            <p className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
          )}
          {state?.ok && state.message && (
            <p className="mb-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{state.message}</p>
          )}
          <button type="submit" disabled={pending} className="btn-accent">
            <UserPlus className="h-4 w-4" />
            {pending ? "Creating…" : "Create account"}
          </button>
        </div>
      </form>
    </div>
  );
}
