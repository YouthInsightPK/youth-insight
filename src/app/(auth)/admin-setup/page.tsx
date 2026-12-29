import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { getAuth } from "@/lib/auth";
import { bootstrapAvailable } from "../actions";
import { AdminSetupForm } from "./AdminSetupForm";

export const metadata: Metadata = { title: "Administrator setup", robots: { index: false } };

export default async function AdminSetupPage() {
  const { userId } = await getAuth();
  if (userId) redirect("/admin");

  const available = await bootstrapAvailable();

  if (!available) {
    return (
      <div>
        <div className="flex items-center gap-2 text-brand-600">
          <ShieldCheck className="h-5 w-5" />
          <h1 className="text-2xl font-bold text-brand-700">Setup complete</h1>
        </div>
        <p className="mt-3 text-sm text-muted">
          The first administrator has already been created. New Admin and
          SuperAdmin accounts are now created from inside the portal by a
          SuperAdmin.
        </p>
        <Link href="/login" className="btn-accent mt-6 inline-flex">
          Go to log in
        </Link>
      </div>
    );
  }

  return <AdminSetupForm />;
}
