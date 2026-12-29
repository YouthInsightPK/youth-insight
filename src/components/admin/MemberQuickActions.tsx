"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, X } from "lucide-react";
import { setMemberStatus } from "@/app/admin/actions";

export function MemberQuickActions({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();

  function act(next: "approved" | "rejected") {
    start(async () => {
      await setMemberStatus(id, next);
      router.refresh();
    });
  }

  if (status === "approved") {
    return (
      <button
        type="button"
        disabled={pending}
        onClick={() => act("rejected")}
        className="rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
      >
        Revoke
      </button>
    );
  }

  return (
    <div className="flex items-center justify-end gap-1">
      <button
        type="button"
        disabled={pending}
        onClick={() => act("approved")}
        className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-2 py-1 text-xs font-semibold text-white hover:bg-emerald-600 disabled:opacity-50"
      >
        <Check className="h-3.5 w-3.5" /> Approve
      </button>
      {status !== "rejected" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => act("rejected")}
          className="inline-flex items-center gap-1 rounded-md border border-red-200 px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
        >
          <X className="h-3.5 w-3.5" /> Reject
        </button>
      )}
    </div>
  );
}
