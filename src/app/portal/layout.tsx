import Link from "next/link";
import { redirect } from "next/navigation";
import { Home, LayoutDashboard, Shield, UserCog } from "lucide-react";
import { getAuth, isStaff } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Logo } from "@/components/Logo";
import { LogoutButton } from "@/components/LogoutButton";
import { MaczacCredit } from "@/components/MaczacCredit";

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured()) {
    return <NotConfigured />;
  }
  const { userId, profile } = await getAuth();
  if (!userId) redirect("/login?next=/portal");

  const staff = isStaff(profile);

  return (
    <div className="flex min-h-screen flex-col bg-brand-50/40">
      <header className="sticky top-0 z-40 border-b border-brand-100 bg-white">
        <div className="container-px flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Logo />
            <span className="hidden text-sm font-medium text-muted sm:inline">
              Member Portal
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="btn-ghost text-sm">
              <Home className="h-4 w-4" /> Website
            </Link>
            {staff && (
              <Link href="/admin" className="btn-ghost text-sm">
                <Shield className="h-4 w-4" /> Admin
              </Link>
            )}
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="container-px flex flex-1 gap-8 py-8">
        <aside className="hidden w-52 shrink-0 lg:block">
          <nav className="space-y-1">
            <PortalLink href="/portal" icon={LayoutDashboard} label="Dashboard" />
            <PortalLink href="/portal/profile" icon={UserCog} label="My Profile" />
            {staff && <PortalLink href="/admin" icon={Shield} label="Admin Portal" />}
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>

      <footer className="mt-auto border-t border-brand-100 bg-white">
        <div className="container-px flex justify-center py-4">
          <MaczacCredit />
        </div>
      </footer>
    </div>
  );
}

function PortalLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Home;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-ink/80 hover:bg-white hover:text-brand-600"
    >
      <Icon className="h-4 w-4" /> {label}
    </Link>
  );
}

function NotConfigured() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="card max-w-md p-8 text-center">
        <h1 className="text-xl font-bold text-brand-700">Portal not available yet</h1>
        <p className="prose-content mt-3 text-sm">
          Member accounts need Supabase to be connected. Add your Supabase keys to
          <code className="mx-1 rounded bg-brand-50 px-1">.env.local</code> and run the
          migrations (see <strong>SETUP.md</strong>).
        </p>
        <Link href="/" className="btn-outline mt-6">
          Back to website
        </Link>
      </div>
    </div>
  );
}
