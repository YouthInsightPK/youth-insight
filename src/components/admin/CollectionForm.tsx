"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { upsertRow, type ActionResult } from "@/app/admin/actions";
import type { FieldDef } from "@/lib/admin/collections";
import { MediaUpload } from "./MediaUpload";

export function CollectionForm({
  collectionKey,
  fields,
  initial,
  singular,
}: {
  collectionKey: string;
  fields: FieldDef[];
  initial?: Record<string, unknown> | null;
  singular: string;
}) {
  const router = useRouter();
  const boundAction = upsertRow.bind(null, collectionKey);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    boundAction,
    null,
  );

  useEffect(() => {
    if (state?.ok) {
      router.push(`/admin/collections/${collectionKey}`);
      router.refresh();
    }
  }, [state, router, collectionKey]);

  const val = (name: string) => {
    const v = initial?.[name];
    if (v === null || v === undefined) return "";
    return String(v);
  };

  return (
    <form action={action} className="space-y-5">
      <div className="flex items-center justify-between">
        <Link
          href={`/admin/collections/${collectionKey}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to list
        </Link>
      </div>

      <div className="card space-y-5 p-6">
        {initial?.id ? <input type="hidden" name="id" value={String(initial.id)} /> : null}

        {fields.map((f) => (
          <FieldInput key={f.name} field={f} defaultValue={val(f.name)} folder={collectionKey} />
        ))}

        {state && !state.ok && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
        )}

        <div className="flex gap-3">
          <button type="submit" disabled={pending} className="btn-accent">
            <Save className="h-4 w-4" />
            {pending ? "Saving…" : initial?.id ? `Update ${singular}` : `Create ${singular}`}
          </button>
          <Link href={`/admin/collections/${collectionKey}`} className="btn-outline">
            Cancel
          </Link>
        </div>
      </div>
    </form>
  );
}

function FieldInput({
  field,
  defaultValue,
  folder,
}: {
  field: FieldDef;
  defaultValue: string;
  folder: string;
}) {
  const req = field.required;
  const common = { id: field.name, name: field.name, required: req };

  return (
    <div>
      <label htmlFor={field.name} className="label">
        {field.label} {req && <span className="text-accent-500">*</span>}
      </label>

      {field.type === "textarea" && (
        <textarea {...common} rows={4} defaultValue={defaultValue} className="input resize-y" placeholder={field.placeholder} />
      )}

      {field.type === "richtext" && (
        <textarea {...common} rows={14} defaultValue={defaultValue} className="input resize-y font-mono text-[13px] leading-6" placeholder={field.placeholder} />
      )}

      {field.type === "boolean" && (
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name={field.name}
            defaultChecked={defaultValue === "true"}
            className="h-4 w-4 accent-[var(--color-brand-500)]"
          />
          <span className="text-sm text-muted">Enabled</span>
        </label>
      )}

      {field.type === "select" && (
        <select {...common} defaultValue={defaultValue || String(field.default ?? "")} className="input">
          {field.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      )}

      {(field.type === "image" || field.type === "file") && (
        <MediaUpload
          name={field.name}
          defaultValue={defaultValue}
          kind={field.type}
          folder={folder}
          required={req}
          placeholder={field.placeholder}
        />
      )}

      {(field.type === "text" || field.type === "url") && (
        <input {...common} type="text" defaultValue={defaultValue} className="input" placeholder={field.placeholder} />
      )}

      {field.type === "number" && (
        <input {...common} type="number" defaultValue={defaultValue || String(field.default ?? 0)} className="input" />
      )}

      {field.type === "date" && (
        <input {...common} type="date" defaultValue={defaultValue ? defaultValue.slice(0, 10) : ""} className="input" />
      )}

      {field.help && <p className="mt-1 text-xs text-muted">{field.help}</p>}
    </div>
  );
}
