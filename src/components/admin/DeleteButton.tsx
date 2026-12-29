"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export function DeleteButton({
  onDelete,
  label = "Delete",
  confirmText = "Delete this item? This cannot be undone.",
  compact,
}: {
  onDelete: () => Promise<{ ok: boolean; error?: string }>;
  label?: string;
  confirmText?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handle() {
    if (!window.confirm(confirmText)) return;
    startTransition(async () => {
      const res = await onDelete();
      if (!res.ok) setError(res.error ?? "Could not delete.");
      else router.refresh();
    });
  }

  if (compact) {
    return (
      <button
        type="button"
        onClick={handle}
        disabled={pending}
        title={error ?? label}
        className="rounded-md p-1.5 text-red-500 hover:bg-red-50 disabled:opacity-50"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handle}
      disabled={pending}
      className="btn border border-red-200 text-red-600 hover:bg-red-50"
    >
      <Trash2 className="h-4 w-4" /> {pending ? "Deleting…" : label}
    </button>
  );
}
