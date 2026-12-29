import Link from "next/link";
import { notFound } from "next/navigation";
import { Plus, Pencil } from "lucide-react";
import { getCollection } from "@/lib/admin/collections";
import { listRows } from "@/lib/admin/data";
import { deleteRow } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Icon } from "@/components/admin/Icon";
import { TableFilters, type TableFilterDef } from "@/components/admin/TableFilters";
import { EmptyState } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export default async function CollectionListPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const config = getCollection(collection);
  if (!config) notFound();

  const rows = await listRows(collection);
  const columns = config.fields.filter((f) => f.listColumn);

  // Build client-side filters: a Yes/No toggle for each boolean column and a
  // dropdown for each select column that has options.
  const filterCols = columns.filter(
    (c) => c.type === "boolean" || (c.type === "select" && (c.options?.length ?? 0) > 0),
  );
  const filters: TableFilterDef[] = filterCols.map((c) => ({
    key: c.name,
    label: c.label,
    options:
      c.type === "boolean"
        ? [
            { value: "yes", label: "Yes" },
            { value: "no", label: "No" },
          ]
        : (c.options ?? []),
  }));

  function rowFilterData(row: Record<string, unknown>) {
    const d: Record<string, string> = {};
    for (const c of filterCols) {
      const v = row[c.name];
      d[`data-${c.name}`] =
        c.type === "boolean" ? (v ? "yes" : "no") : v == null ? "" : String(v);
    }
    return d;
  }
  function rowSearch(row: Record<string, unknown>) {
    return columns
      .map((c) => {
        const v = row[c.name];
        return v == null ? "" : String(v);
      })
      .join(" ");
  }

  function renderCell(row: Record<string, unknown>, fieldName: string, type: string) {
    const v = row[fieldName];
    if (type === "boolean") {
      return (
        <span className={`badge ${v ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>
          {v ? "Yes" : "No"}
        </span>
      );
    }
    if (type === "date") return formatDate(v as string);
    const s = v == null ? "-" : String(v);
    return s.length > 60 ? s.slice(0, 60) + "…" : s;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-brand-600">
            <Icon name={config.icon} className="h-5 w-5" />
            <h1 className="text-2xl font-bold text-brand-700">{config.label}</h1>
          </div>
          <p className="mt-1 text-sm text-muted">{config.description}</p>
        </div>
        <Link href={`/admin/collections/${collection}/new`} className="btn-accent shrink-0">
          <Plus className="h-4 w-4" /> Add {config.singular}
        </Link>
      </div>

      {rows.length === 0 ? (
        <EmptyState
          title={`No ${config.label.toLowerCase()} yet`}
          description={`Click “Add ${config.singular}” to create the first one.`}
        />
      ) : (
        <TableFilters
          searchPlaceholder={`Search ${config.label.toLowerCase()}…`}
          filters={filters}
        >
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-brand-100 bg-brand-50/60 text-left">
                    {columns.map((c) => (
                      <th key={c.name} className="px-4 py-3 font-semibold text-ink">
                        {c.label}
                      </th>
                    ))}
                    <th className="px-4 py-3 text-right font-semibold text-ink">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr
                      key={String(row.id)}
                      className="border-b border-brand-50 last:border-0 hover:bg-brand-50/30"
                      data-row
                      data-search={rowSearch(row)}
                      {...rowFilterData(row)}
                    >
                      {columns.map((c) => (
                      <td key={c.name} className="px-4 py-3 text-ink/90">
                        {renderCell(row, c.name, c.type)}
                      </td>
                    ))}
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/collections/${collection}/${row.id}`}
                          className="rounded-md p-1.5 text-brand-500 hover:bg-brand-50"
                          aria-label="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <DeleteButton
                          compact
                          onDelete={deleteRow.bind(null, collection, String(row.id))}
                        />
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
