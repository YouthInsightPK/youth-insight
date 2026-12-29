"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

export interface TableFilterDef {
  /** Matches the `data-<key>` attribute set on each row. */
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

/**
 * Wraps a server-rendered table (or list of cards) and filters it on the
 * client. Each filterable row must carry `data-row`, a `data-search` string of
 * its searchable text, and a `data-<key>` attribute for every filter below.
 * Rows are shown/hidden in place, so all bespoke cell markup and row actions
 * keep working untouched.
 */
export function TableFilters({
  searchPlaceholder = "Search…",
  filters = [],
  initialSelected,
  children,
}: {
  searchPlaceholder?: string;
  filters?: TableFilterDef[];
  /** Pre-select filters on first render, e.g. from a deep link. */
  initialSelected?: Record<string, string>;
  children: React.ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Record<string, string>>(initialSelected ?? {});
  const [shown, setShown] = useState<number | null>(null);
  const [total, setTotal] = useState(0);

  const apply = (nq: string, nsel: Record<string, string>) => {
    const rows =
      wrapRef.current?.querySelectorAll<HTMLElement>("[data-row]") ?? [];
    const ql = nq.trim().toLowerCase();
    let visible = 0;
    rows.forEach((r) => {
      const text = (r.getAttribute("data-search") || "").toLowerCase();
      let ok = !ql || text.includes(ql);
      if (ok) {
        for (const f of filters) {
          const v = nsel[f.key];
          if (v && (r.getAttribute("data-" + f.key) || "") !== v) {
            ok = false;
            break;
          }
        }
      }
      r.style.display = ok ? "" : "none";
      if (ok) visible++;
    });
    setTotal(rows.length);
    setShown(visible);
  };

  // On mount, count rows and apply any pre-selected filters from a deep link.
  useEffect(() => {
    apply(q, sel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasActiveFilter = q.trim() !== "" || Object.values(sel).some(Boolean);

  const clearAll = () => {
    setQ("");
    setSel({});
    apply("", {});
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative flex-1 sm:min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              apply(e.target.value, sel);
            }}
            placeholder={searchPlaceholder}
            className="input pl-9"
            aria-label="Search"
          />
        </div>
        {filters.map((f) => (
          <select
            key={f.key}
            value={sel[f.key] ?? ""}
            onChange={(e) => {
              const nsel = { ...sel, [f.key]: e.target.value };
              setSel(nsel);
              apply(q, nsel);
            }}
            className="input sm:w-auto"
            aria-label={f.label}
          >
            <option value="">All {f.label.toLowerCase()}</option>
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ))}
        {hasActiveFilter && (
          <button
            type="button"
            onClick={clearAll}
            className="btn-ghost shrink-0 text-sm"
          >
            <X className="h-4 w-4" /> Clear
          </button>
        )}
      </div>

      {shown !== null && (
        <p className="text-xs text-muted">
          Showing <span className="font-semibold text-ink">{shown}</span> of{" "}
          {total}
        </p>
      )}

      <div ref={wrapRef}>{children}</div>

      {shown === 0 && (
        <p className="rounded-xl border border-dashed border-brand-200 bg-brand-50/50 px-4 py-6 text-center text-sm text-muted">
          No records match your filters.
        </p>
      )}
    </div>
  );
}
