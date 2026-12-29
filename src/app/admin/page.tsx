import Link from "next/link";
import {
  Users,
  Clock,
  MessageSquare,
  Newspaper,
  GraduationCap,
  ArrowRight,
  PlusCircle,
} from "lucide-react";
import { getAuth } from "@/lib/auth";
import { getAdminStats } from "@/lib/admin/data";
import { COLLECTION_LIST } from "@/lib/admin/collections";
import { SINGLETON_LIST } from "@/lib/admin/singletons";
import { Icon } from "@/components/admin/Icon";

export default async function AdminDashboard() {
  const [{ profile }, stats] = await Promise.all([getAuth(), getAdminStats()]);

  const tiles = [
    { label: "Members", value: stats.members, icon: Users, href: "/admin/members", color: "brand" },
    { label: "Pending approvals", value: stats.pending, icon: Clock, href: "/admin/members?status=pending", color: "amber" },
    { label: "New messages", value: stats.unhandledMessages, icon: MessageSquare, href: "/admin/messages", color: "accent" },
    { label: "Articles", value: stats.articles, icon: Newspaper, href: "/admin/collections/articles", color: "brand" },
    { label: "Chapters", value: stats.chapters, icon: GraduationCap, href: "/admin/collections/chapters", color: "brand" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-brand-700">
          Welcome, {profile?.full_name.split(" ")[0] || "Admin"}
        </h1>
        <p className="mt-1 text-sm text-muted">
          Manage every part of the Youth Insight website from here.
        </p>
      </div>

      {/* Stat tiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => (
          <Link
            key={t.label}
            href={t.href}
            className="card flex items-center justify-between p-5 transition hover:shadow-md"
          >
            <div>
              <p className="text-3xl font-bold text-brand-600">{t.value}</p>
              <p className="mt-1 text-sm text-muted">{t.label}</p>
            </div>
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                t.color === "amber"
                  ? "bg-amber-50 text-amber-600"
                  : t.color === "accent"
                    ? "bg-accent-50 text-accent-600"
                    : "bg-brand-50 text-brand-500"
              }`}
            >
              <t.icon className="h-6 w-6" />
            </div>
          </Link>
        ))}
      </div>

      {/* Pages & content */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
          Edit page content
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SINGLETON_LIST.map((s) => (
            <Link
              key={s.key}
              href={`/admin/content/${s.key}`}
              className="card flex items-center gap-3 p-4 transition hover:shadow-md"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-500">
                <Icon name={s.icon} className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium text-ink">{s.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">
          Manage collections
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTION_LIST.map((c) => (
            <div key={c.key} className="card flex items-center justify-between p-4">
              <Link
                href={`/admin/collections/${c.key}`}
                className="flex items-center gap-3"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-500">
                  <Icon name={c.icon} className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-ink">{c.label}</span>
              </Link>
              <div className="flex items-center gap-1">
                <Link
                  href={`/admin/collections/${c.key}/new`}
                  className="rounded-md p-1.5 text-brand-500 hover:bg-brand-50"
                  aria-label={`Add ${c.singular}`}
                >
                  <PlusCircle className="h-4 w-4" />
                </Link>
                <Link
                  href={`/admin/collections/${c.key}`}
                  className="rounded-md p-1.5 text-muted hover:bg-brand-50"
                  aria-label="Open"
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
