import { Mail } from "lucide-react";
import { listMessages } from "@/lib/admin/data";
import { MessageActions } from "@/components/admin/MessageActions";
import { TableFilters } from "@/components/admin/TableFilters";
import { EmptyState } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export default async function MessagesPage() {
  const messages = await listMessages();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-700">Contact Messages</h1>
        <p className="mt-1 text-sm text-muted">
          Messages submitted through the website contact form.
        </p>
      </div>

      {messages.length === 0 ? (
        <EmptyState title="No messages yet" description="Submissions from the contact form will appear here." />
      ) : (
        <TableFilters
          searchPlaceholder="Search sender, email, subject or message…"
          filters={[
            {
              key: "status",
              label: "Statuses",
              options: [
                { value: "new", label: "New / unhandled" },
                { value: "handled", label: "Handled" },
              ],
            },
          ]}
        >
          <div className="space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`card p-5 ${m.handled ? "opacity-70" : ""}`}
                data-row
                data-search={`${m.name} ${m.email} ${m.subject ?? ""} ${m.message}`}
                data-status={m.handled ? "handled" : "new"}
              >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-ink">{m.subject || "(no subject)"}</h3>
                    {!m.handled && <span className="badge bg-accent-50 text-accent-700">New</span>}
                  </div>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                    <Mail className="h-3.5 w-3.5" />
                    <span className="font-medium text-ink">{m.name}</span>
                    <a href={`mailto:${m.email}`} className="text-brand-600 hover:underline">
                      {m.email}
                    </a>
                    <span>· {formatDate(m.created_at)}</span>
                  </p>
                </div>
                <MessageActions id={m.id} handled={m.handled} />
              </div>
                <p className="prose-content mt-3 whitespace-pre-wrap text-sm">{m.message}</p>
              </div>
            ))}
          </div>
        </TableFilters>
      )}
    </div>
  );
}
