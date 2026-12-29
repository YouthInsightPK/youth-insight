"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setAdminFlags } from "@/app/admin/actions";

export function UserRoleControls({
  id,
  isAdmin,
  isSuperAdmin,
  disabled,
}: {
  id: string;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  disabled?: boolean;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function update(nextAdmin: boolean, nextSuper: boolean) {
    setError(null);
    start(async () => {
      const res = await setAdminFlags(id, nextAdmin, nextSuper);
      if (!res.ok) setError(res.error ?? "Failed");
      else router.refresh();
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-1.5 text-xs font-medium text-ink">
          <input
            type="checkbox"
            checked={isAdmin || isSuperAdmin}
            disabled={disabled || pending || isSuperAdmin}
            onChange={(e) => update(e.target.checked, isSuperAdmin)}
            className="h-4 w-4 accent-[var(--color-brand-500)]"
          />
          Admin
        </label>
        <label className="flex items-center gap-1.5 text-xs font-medium text-ink">
          <input
            type="checkbox"
            checked={isSuperAdmin}
            disabled={disabled || pending}
            onChange={(e) => update(e.target.checked || isAdmin, e.target.checked)}
            className="h-4 w-4 accent-[var(--color-accent-500)]"
          />
          SuperAdmin
        </label>
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
