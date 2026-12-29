"use client";

import { useActionState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { saveSingleton, type ActionResult } from "@/app/admin/actions";
import type { SingletonField } from "@/lib/admin/singletons";
import { MediaUpload } from "./MediaUpload";

export function SingletonForm({
  singletonKey,
  fields,
  value,
}: {
  singletonKey: string;
  fields: SingletonField[];
  value: Record<string, unknown>;
}) {
  const boundAction = saveSingleton.bind(null, singletonKey);
  const [state, action, pending] = useActionState<ActionResult | null, FormData>(
    boundAction,
    null,
  );

  const str = (name: string) => {
    const v = value[name];
    return v == null ? "" : String(v);
  };
  const listStr = (name: string) => {
    const v = value[name];
    return Array.isArray(v) ? v.join("\n") : "";
  };

  return (
    <form action={action} className="card space-y-5 p-6">
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name} className="label">
            {f.label}
          </label>
          {f.type === "text" && (
            <input id={f.name} name={f.name} defaultValue={str(f.name)} className="input" placeholder={f.placeholder} />
          )}
          {f.type === "textarea" && (
            <textarea id={f.name} name={f.name} defaultValue={str(f.name)} rows={4} className="input resize-y" placeholder={f.placeholder} />
          )}
          {f.type === "list" && (
            <textarea id={f.name} name={f.name} defaultValue={listStr(f.name)} rows={5} className="input resize-y" placeholder={f.placeholder} />
          )}
          {f.type === "image" && (
            <MediaUpload
              name={f.name}
              defaultValue={str(f.name)}
              kind="image"
              folder={singletonKey}
              placeholder={f.placeholder}
            />
          )}
          {f.help && <p className="mt-1 text-xs text-muted">{f.help}</p>}
        </div>
      ))}

      {state?.ok && (
        <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          <CheckCircle2 className="h-4 w-4" /> Saved - changes are live on the website.
        </p>
      )}
      {state && !state.ok && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{state.error}</p>
      )}

      <button type="submit" disabled={pending} className="btn-accent">
        <Save className="h-4 w-4" /> {pending ? "Saving…" : "Save changes"}
      </button>
    </form>
  );
}
