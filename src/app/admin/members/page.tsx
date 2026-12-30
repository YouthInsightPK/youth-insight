import Link from "next/link";
import { Eye } from "lucide-react";
import { listMembers } from "@/lib/admin/data";
import { MEMBERSHIP_ROLE_LABELS, type MembershipRole } from "@/lib/types";
import { MemberQuickActions } from "@/components/admin/MemberQuickActions";
import { TableFilters } from "@/components/admin/TableFilters";
import { EmptyState } from "@/components/ui";
import { formatDate } from "@/lib/utils";

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    approved: "bg-emerald-50 text-emerald-700",
    pending: "bg-amber-50 text-amber-700",
    rejected: "bg-red-50 text-red-700",
  };
  return <span className={`badge capitalize ${map[status] ?? "bg-slate-100 text-slate-600"}`}>{status}</span>;
}

export default async function MembersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; role?: string }>;
}) {
  const sp = await searchParams;
  const members = await listMembers();
  const initialSelected: Record<string, string> = {};
  if (sp.status) initialSelected.status = sp.status;
  if (sp.role) initialSelected.role = sp.role;

  const roleOptions = (Object.keys(MEMBERSHIP_ROLE_LABELS) as MembershipRole[]).map(
    (r) => ({ value: r, label: MEMBERSHIP_ROLE_LABELS[r] }),
  );

  const exportColumns = [
    { key: "full_name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "whatsapp", label: "WhatsApp" },
    { key: "role", label: "Role" },
    { key: "access", label: "Access" },
    { key: "status", label: "Status" },
    { key: "code", label: "Code confirmed" },
    { key: "university", label: "University" },
    { key: "degree_program", label: "Degree & semester" },
    { key: "city", label: "City" },
    { key: "gender", label: "Gender" },
    { key: "resident_type", label: "Resident type" },
    { key: "area_of_interest", label: "Area of interest" },
    { key: "joined", label: "Joined" },
  ];
  const exportRows = members.map((m) => ({
    id: m.id,
    full_name: m.full_name ?? "",
    email: m.email,
    whatsapp: m.whatsapp ?? "",
    role: MEMBERSHIP_ROLE_LABELS[m.role as MembershipRole] ?? m.role,
    access: m.is_super_admin ? "SuperAdmin" : m.is_admin ? "Admin" : "Member",
    status: m.status,
    code: m.code_verified,
    university: m.university ?? "",
    degree_program: m.degree_program ?? "",
    city: m.city ?? "",
    gender: m.gender ?? "",
    resident_type: m.resident_type ?? "",
    area_of_interest: m.area_of_interest ?? "",
    joined: formatDate(m.created_at),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-700">Members & Applications</h1>
        <p className="mt-1 text-sm text-muted">
          Approve new applicants and manage every account. Filter by status, role,
          access level, registration state, or search by name, email or university.
        </p>
      </div>

      {members.length === 0 ? (
        <EmptyState title="No members found" description="No accounts have been created yet." />
      ) : (
        <TableFilters
          searchPlaceholder="Search name, email or university…"
          initialSelected={initialSelected}
          exportConfig={{
            filename: "youthinsight-members",
            columns: exportColumns,
            rows: exportRows,
          }}
          filters={[
            {
              key: "status",
              label: "Statuses",
              options: [
                { value: "pending", label: "Pending" },
                { value: "approved", label: "Approved" },
                { value: "rejected", label: "Rejected" },
              ],
            },
            { key: "role", label: "Roles", options: roleOptions },
            {
              key: "access",
              label: "Access",
              options: [
                { value: "superadmin", label: "SuperAdmin" },
                { value: "admin", label: "Admin" },
                { value: "member", label: "Member" },
              ],
            },
            {
              key: "code",
              label: "Registration",
              options: [
                { value: "verified", label: "Code confirmed" },
                { value: "unverified", label: "No code yet" },
              ],
            },
          ]}
        >
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brand-100 bg-brand-50/60 text-left">
                    <th className="px-4 py-3 font-semibold">Name</th>
                    <th className="px-4 py-3 font-semibold">Role</th>
                    <th className="px-4 py-3 font-semibold">University</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Joined</th>
                    <th className="px-4 py-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((m) => (
                    <tr
                      key={m.id}
                      className="border-b border-brand-50 last:border-0 hover:bg-brand-50/30"
                      data-row
                      data-id={m.id}
                      data-search={`${m.full_name ?? ""} ${m.email} ${m.university ?? ""}`}
                      data-status={m.status}
                      data-role={m.role}
                      data-access={m.is_super_admin ? "superadmin" : m.is_admin ? "admin" : "member"}
                      data-code={m.code_verified ? "verified" : "unverified"}
                    >
                      <td className="px-4 py-3">
                        <div className="font-medium text-ink">{m.full_name || "-"}</div>
                        <div className="text-xs text-muted">{m.email}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div>{MEMBERSHIP_ROLE_LABELS[m.role as MembershipRole] ?? m.role}</div>
                        {(m.is_admin || m.is_super_admin) && (
                          <span className="badge mt-1 bg-accent-50 text-accent-700">
                            {m.is_super_admin ? "SuperAdmin" : "Admin"}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-ink/80">{m.university || "-"}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={m.status} />
                        {!m.code_verified && (
                          <span className="badge ml-1 bg-slate-100 text-slate-600">No code</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-ink/70">{formatDate(m.created_at)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <MemberQuickActions id={m.id} status={m.status} />
                          <Link
                            href={`/admin/members/${m.id}`}
                            className="rounded-md p-1.5 text-brand-500 hover:bg-brand-50"
                            aria-label="View"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TableFilters>
      )}
    </div>
  );
}
