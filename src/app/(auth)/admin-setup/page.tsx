import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck, AlertTriangle } from "lucide-react";
import { getAuth } from "@/lib/auth";
import { bootstrapStatus } from "../actions";
import { AdminSetupForm } from "./AdminSetupForm";

export const metadata: Metadata = { title: "Administrator setup", robots: { index: false } };

// Must evaluate per request: it reads runtime env + the live database.
export const dynamic = "force-dynamic";

export default async function AdminSetupPage() {
  const { userId } = await getAuth();
  if (userId) redirect("/admin");

  const status = await bootstrapStatus();

  if (status === "available") return <AdminSetupForm />;

  const content =
    status === "exists"
      ? {
          title: "Setup complete",
          body: "The first administrator has already been created. New Admin and SuperAdmin accounts are now created from inside the portal by a SuperAdmin.",
          warn: false,
        }
      : status === "no_emails"
        ? {
            title: "Admin email not configured",
            body: "No administrator email is set. In Vercel, add the SUPERADMIN_EMAILS environment variable (your email address) to the Production environment, then redeploy and reload this page.",
            warn: true,
          }
        : {
            title: "Service key not configured",
            body: "The Supabase service-role key isn't available to the server yet. In Vercel, add SUPABASE_SERVICE_ROLE_KEY to the Production environment, then redeploy and reload this page.",
            warn: true,
          };

  return (
    <div>
      <div className={`flex items-center gap-2 ${content.warn ? "text-amber-600" : "text-brand-600"}`}>
        {content.warn ? <AlertTriangle className="h-5 w-5" /> : <ShieldCheck className="h-5 w-5" />}
        <h1 className="text-2xl font-bold text-brand-700">{content.title}</h1>
      </div>
      <p className="mt-3 text-sm text-muted">{content.body}</p>
      <Link href="/login" className="btn-accent mt-6 inline-flex">
        Go to log in
      </Link>
    </div>
  );
}
