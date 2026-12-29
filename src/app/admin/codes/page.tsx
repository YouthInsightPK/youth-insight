import { KeyRound } from "lucide-react";
import { listCodes } from "@/lib/admin/data";
import { TableFilters } from "@/components/admin/TableFilters";
import { EmptyState } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export default async function CodesPage() {
  const codes = await listCodes();
  const used = codes.filter((c) => c.used).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-700">Registration Codes</h1>
        <p className="mt-1 text-sm text-muted">
          Every registrant receives a code to complete registration. Track them here.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <p className="text-3xl font-bold text-brand-600">{codes.length}</p>
          <p className="mt-1 text-sm text-muted">Total issued</p>
        </div>
        <div className="card p-5">
          <p className="text-3xl font-bold text-emerald-600">{used}</p>
          <p className="mt-1 text-sm text-muted">Confirmed</p>
        </div>
        <div className="card p-5">
          <p className="text-3xl font-bold text-amber-600">{codes.length - used}</p>
          <p className="mt-1 text-sm text-muted">Pending</p>
        </div>
      </div>

      {codes.length === 0 ? (
        <EmptyState title="No codes yet" description="Codes are generated automatically when someone signs up." />
      ) : (
        <TableFilters
          searchPlaceholder="Search code or email…"
          filters={[
            {
              key: "status",
              label: "Statuses",
              options: [
                { value: "confirmed", label: "Confirmed" },
                { value: "pending", label: "Pending" },
              ],
            },
          ]}
        >
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brand-100 bg-brand-50/60 text-left">
                    <th className="px-4 py-3 font-semibold">Code</th>
                    <th className="px-4 py-3 font-semibold">Email</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Issued</th>
                  </tr>
                </thead>
                <tbody>
                  {codes.map((c) => (
                    <tr
                      key={c.id}
                      className="border-b border-brand-50 last:border-0"
                      data-row
                      data-search={`${c.code} ${c.email ?? ""}`}
                      data-status={c.used ? "confirmed" : "pending"}
                    >
                      <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-brand-700">
                        <KeyRound className="h-3.5 w-3.5 text-brand-400" />
                        {c.code}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-ink/80">{c.email ?? "-"}</td>
                    <td className="px-4 py-3">
                      {c.used ? (
                        <span className="badge bg-emerald-50 text-emerald-700">Confirmed</span>
                      ) : (
                        <span className="badge bg-amber-50 text-amber-700">Pending</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-ink/70">{formatDate(c.created_at)}</td>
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
