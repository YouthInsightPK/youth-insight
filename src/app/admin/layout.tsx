import Link from "next/link";
import { redirect } from "next/navigation";
import { Home } from "lucide-react";
import { getAuth, isStaff } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getAdminStats } from "@/lib/admin/data";
import { COLLECTION_LIST } from "@/lib/admin/collections";
import { SINGLETON_LIST } from "@/lib/admin/singletons";
import { AdminSidebar, type NavGroup } from "@/components/admin/AdminSidebar";
import { LogoutButton } from "@/components/LogoutButton";
import { Logo } from "@/components/Logo";
import { MaczacCredit } from "@/components/MaczacCredit";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured()) return <NotConfigured />;

  const { userId, profile } = await getAuth();
  if (!userId) redirect("/login?next=/admin");
  if (!isStaff(profile)) redirect("/portal");

  const stats = await getAdminStats();
  const isSuper = Boolean(profile?.is_super_admin);

  const groups: NavGroup[] = [
    {
      title: "Overview",
      items: [
        { href: "/admin", label: "Dashboard", icon: "LayoutDashboard" },
        { href: "/admin/members", label: "Members", icon: "Users", badge: stats.pending || undefined },
        { href: "/admin/messages", label: "Messages", icon: "MessageSquare", badge: stats.unhandledMessages || undefined },
        { href: "/admin/codes", label: "Registration codes", icon: "KeyRound" },
      ],
    },
    {
      title: "Pages & Content",
      items: SINGLETON_LIST.map((s) => ({
        href: `/admin/content/${s.key}`,
        label: s.label,
        icon: s.icon,
      })),
    },
    {
      title: "Collections",
      items: COLLECTION_LIST.map((c) => ({
        href: `/admin/collections/${c.key}`,
        label: c.label,
        icon: c.icon,
      })),
    },
  ];

  if (isSuper) {
    groups.push({
      title: "SuperAdmin",
      items: [{ href: "/admin/users", label: "Users & Roles", icon: "ShieldCheck" }],
    });
  }

  return (
    <div className="flex min-h-screen flex-col bg-brand-50/40">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-brand-100 bg-white px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Logo />
          <span className="hidden rounded-md bg-brand-50 px-2 py-1 text-xs font-semibold text-brand-600 sm:inline">
            {isSuper ? "SuperAdmin" : "Admin"} Portal
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/" className="btn-ghost text-sm">
            <Home className="h-4 w-4" />
            <span className="hidden sm:inline">View site</span>
          </Link>
          <Link href="/portal" className="btn-ghost text-sm">
            My portal
          </Link>
          <LogoutButton />
        </div>
      </header>

      <div className="flex flex-1">
        <AdminSidebar groups={groups} />
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-5xl">{children}</div>
          <div className="mx-auto mt-10 flex max-w-5xl justify-center border-t border-brand-100 pt-4">
            <MaczacCredit />
          </div>
        </main>
      </div>
    </div>
  );
}

function NotConfigured() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="card max-w-md p-8 text-center">
        <h1 className="text-xl font-bold text-brand-700">Admin portal not available</h1>
        <p className="prose-content mt-3 text-sm">
          Connect Supabase (URL, anon key and service-role key) in
          <code className="mx-1 rounded bg-brand-50 px-1">.env.local</code>, run the
          migrations and seed, then create a SuperAdmin. See <strong>SETUP.md</strong>.
        </p>
        <Link href="/" className="btn-outline mt-6">
          Back to website
        </Link>
      </div>
    </div>
  );
}
