"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Trash2, Undo2 } from "lucide-react";
import { setMessageHandled, deleteMessage } from "@/app/admin/actions";

export function MessageActions({ id, handled }: { id: string; handled: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        disabled={pending}
        onClick={() => start(async () => { await setMessageHandled(id, !handled); router.refresh(); })}
        className="inline-flex items-center gap-1 rounded-md border border-brand-200 px-2 py-1 text-xs font-medium text-brand-600 hover:bg-brand-50 disabled:opacity-50"
      >
        {handled ? <><Undo2 className="h-3.5 w-3.5" /> Reopen</> : <><Check className="h-3.5 w-3.5" /> Mark done</>}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => {
          if (!confirm("Delete this message?")) return;
          start(async () => { await deleteMessage(id); router.refresh(); });
        }}
        className="rounded-md p-1.5 text-red-500 hover:bg-red-50 disabled:opacity-50"
        aria-label="Delete"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
