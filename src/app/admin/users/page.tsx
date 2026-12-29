import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { getAuth } from "@/lib/auth";
import { listMembers } from "@/lib/admin/data";
import { UserRoleControls } from "@/components/admin/UserRoleControls";
import { CreateStaffForm } from "@/components/admin/CreateStaffForm";
import { TableFilters } from "@/components/admin/TableFilters";
import { initials } from "@/lib/utils";

export default async function UsersPage() {
  const auth = await getAuth();
  if (!auth.profile?.is_super_admin) redirect("/admin");

  const members = await listMembers();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-brand-600">
        <ShieldCheck className="h-5 w-5" />
        <h1 className="text-2xl font-bold text-brand-700">Users &amp; Roles</h1>
      </div>
      <p className="-mt-3 text-sm text-muted">
        Grant or revoke Admin and SuperAdmin access. SuperAdmins can manage everything,
        including roles; Admins manage content and members.
      </p>

      <CreateStaffForm />

      <TableFilters
        searchPlaceholder="Search name or email…"
        filters={[
          {
            key: "access",
            label: "Access",
            options: [
              { value: "superadmin", label: "SuperAdmin" },
              { value: "admin", label: "Admin" },
              { value: "member", label: "Member" },
            ],
          },
        ]}
      >
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-brand-100 bg-brand-50/60 text-left">
                  <th className="px-4 py-3 font-semibold">User</th>
                  <th className="px-4 py-3 font-semibold">Current access</th>
                  <th className="px-4 py-3 text-right font-semibold">Set roles</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m) => {
                  const isSelf = m.id === auth.userId;
                  return (
                    <tr
                      key={m.id}
                      className="border-b border-brand-50 last:border-0"
                      data-row
                      data-search={`${m.full_name ?? ""} ${m.email}`}
                      data-access={m.is_super_admin ? "superadmin" : m.is_admin ? "admin" : "member"}
                    >
                      <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                          {initials(m.full_name)}
                        </div>
                        <div>
                          <div className="font-medium text-ink">
                            {m.full_name || "-"}
                            {isSelf && <span className="ml-2 text-xs text-muted">(you)</span>}
                          </div>
                          <div className="text-xs text-muted">{m.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {m.is_super_admin ? (
                        <span className="badge bg-accent-50 text-accent-700">SuperAdmin</span>
                      ) : m.is_admin ? (
                        <span className="badge bg-brand-50 text-brand-700">Admin</span>
                      ) : (
                        <span className="badge bg-slate-100 text-slate-600">Member</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end">
                        <UserRoleControls
                          id={m.id}
                          isAdmin={m.is_admin}
                          isSuperAdmin={m.is_super_admin}
                          disabled={isSelf}
                        />
                      </div>
                    </td>
                  </tr>
                );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </TableFilters>
      <p className="text-xs text-muted">
        You can&apos;t change your own roles here (to avoid locking yourself out).
      </p>
    </div>
  );
}
