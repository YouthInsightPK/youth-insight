import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getContact, getSettings } from "@/lib/content";
import { getAuth } from "@/lib/auth";

// Always render public pages from live data so Admin/SuperAdmin edits
// appear immediately (no stale build-time snapshot).
export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, contact, auth] = await Promise.all([
    getSettings(),
    getContact(),
    getAuth(),
  ]);

  return (
    <>
      {settings.announcement && (
        <div className="bg-brand-600 text-center text-sm text-white">
          <div className="container-px py-2">{settings.announcement}</div>
        </div>
      )}
      <SiteHeader orgName={settings.org_name} isAuthed={Boolean(auth.userId)} />
      <main className="flex-1">{children}</main>
      <SiteFooter settings={settings} contact={contact} />
    </>
  );
}
