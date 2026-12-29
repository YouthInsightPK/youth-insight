import Link from "next/link";
import { Eye } from "lucide-react";
import { listMembers } from "@/lib/admin/data";
import { MEMBERSHIP_ROLE_LABELS, type MembershipRole } from "@/lib/types";
import { MemberQuickActions } from "@/components/admin/MemberQuickActions";
import { EmptyState } from "@/components/ui";
import { formatDate } from "@/lib/utils";

const STATUS_TABS = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
];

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
  const status = sp.status ?? "";
  const role = sp.role ?? "";
  const members = await listMembers({
    status: status || undefined,
    role: role || undefined,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-700">Members & Applications</h1>
        <p className="mt-1 text-sm text-muted">
          Approve new Associates, Provisional and Executive Members, and manage all accounts.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_TABS.map((t) => {
          const href = `/admin/members${t.value ? `?status=${t.value}` : ""}`;
          const active = status === t.value;
          return (
            <Link
              key={t.value}
              href={href}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                active ? "bg-brand-500 text-white" : "bg-white text-ink hover:bg-brand-50"
              }`}
            >
              {t.label}
            </Link>
          );
        })}
      </div>

      {members.length === 0 ? (
        <EmptyState title="No members found" description="No accounts match this filter yet." />
      ) : (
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
                  <tr key={m.id} className="border-b border-brand-50 last:border-0 hover:bg-brand-50/30">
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
      )}
    </div>
  );
}
