import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getMember } from "@/lib/admin/data";
import { getAuth } from "@/lib/auth";
import { MEMBERSHIP_ROLE_LABELS, type MembershipRole } from "@/lib/types";
import { initials, formatDate } from "@/lib/utils";
import { MemberEditForm } from "./MemberEditForm";

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [member, auth] = await Promise.all([getMember(id), getAuth()]);
  if (!member) notFound();

  const canDelete = Boolean(auth.profile?.is_super_admin) && auth.userId !== member.id;

  const details: [string, string][] = [
    ["Email", member.email || "-"],
    ["WhatsApp", member.whatsapp || "-"],
    ["Gender", member.gender || "-"],
    ["City", member.city || "-"],
    ["University", member.university || "-"],
    ["Degree & semester", member.degree_program || "-"],
    ["Resident type", member.resident_type === "day_scholar" ? "Day scholar" : member.resident_type === "hostelite" ? "Hostelite" : "-"],
    ["Area of interest", member.area_of_interest || "-"],
    ["Skills", member.skills || "-"],
    ["Hours / week", member.hours_available || "-"],
    ["Previous experience", member.prev_experience || "-"],
    ["How heard", member.how_heard || "-"],
    ["Code verified", member.code_verified ? "Yes" : "No"],
    ["Joined", formatDate(member.created_at)],
  ];

  return (
    <div className="space-y-6">
      <Link
        href="/admin/members"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700"
      >
        <ArrowLeft className="h-4 w-4" /> Back to members
      </Link>

      <div className="card overflow-hidden">
        <div className="flex items-center gap-4 bg-gradient-to-r from-brand-600 to-brand-500 p-6 text-white">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-white/30 bg-white/15 text-xl font-bold">
            {initials(member.full_name)}
          </div>
          <div>
            <h1 className="text-xl font-bold">{member.full_name}</h1>
            <div className="mt-1 flex flex-wrap gap-2 text-sm">
              <span className="badge bg-white/20 text-white">
                {MEMBERSHIP_ROLE_LABELS[member.role as MembershipRole] ?? member.role}
              </span>
              <span className="badge bg-white/20 capitalize text-white">{member.status}</span>
            </div>
          </div>
        </div>
        <dl className="grid gap-x-8 gap-y-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-medium uppercase tracking-wider text-muted">{label}</dt>
              <dd className="mt-0.5 text-sm font-medium text-ink">{value}</dd>
            </div>
          ))}
          <div className="sm:col-span-2 lg:col-span-3">
            <dt className="text-xs font-medium uppercase tracking-wider text-muted">
              Why they want to join
            </dt>
            <dd className="prose-content mt-0.5 text-sm">{member.motivation || "-"}</dd>
          </div>
        </dl>
      </div>

      <MemberEditForm member={member} canDelete={canDelete} />
    </div>
  );
}
