"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Save } from "lucide-react";
import { updateMember, deleteMember, type ActionResult } from "@/app/admin/actions";
import { MEMBERSHIP_ROLE_LABELS, type MembershipRole, type Profile } from "@/lib/types";
import { DeleteButton } from "@/components/admin/DeleteButton";

export function MemberEditForm({
  member,
  canDelete,
}: {
  member: Profile;
  canDelete: boolean;
}) {
  const router = useRouter();
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    updateMember,
    null,
  );

  return (
    <div className="card space-y-5 p-6">
      <h2 className="font-bold text-brand-600">Membership</h2>
      <form action={action} className="space-y-4">
        <input type="hidden" name="id" value={member.id} />
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="role" className="label">
              Role
            </label>
            <select id="role" name="role" defaultValue={member.role} className="input">
              {(Object.keys(MEMBERSHIP_ROLE_LABELS) as MembershipRole[]).map((r) => (
                <option key={r} value={r}>
                  {MEMBERSHIP_ROLE_LABELS[r]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="wing" className="label">
              Wing
            </label>
            <select id="wing" name="wing" defaultValue={member.wing ?? ""} className="input">
              <option value="">—</option>
              <option value="west">West</option>
              <option value="east">East</option>
              <option value="central">Central</option>
            </select>
          </div>
          <div>
            <label htmlFor="status" className="label">
              Status
            </label>
            <select id="status" name="status" defaultValue={member.status} className="input">
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {state?.ok && (
          <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            <CheckCircle2 className="h-4 w-4" /> {state.message ?? "Saved."}
          </p>
        )}
        {state && !state.ok && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
        )}

        <div className="flex items-center justify-between">
          <button type="submit" disabled={pending} className="btn-accent">
            <Save className="h-4 w-4" /> {pending ? "Saving…" : "Save membership"}
          </button>
          {canDelete && (
            <DeleteButton
              label="Delete member"
              confirmText="Delete this member and their account? This cannot be undone."
              onDelete={async () => {
                const res = await deleteMember(member.id);
                if (res.ok) router.push("/admin/members");
                return res;
              }}
            />
          )}
        </div>
      </form>
    </div>
  );
}
