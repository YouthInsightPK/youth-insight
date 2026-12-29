import Link from "next/link";
import Image from "next/image";
import {
  BadgeCheck,
  Clock,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Sparkles,
  XCircle,
  UserCog,
} from "lucide-react";
import { getAuth } from "@/lib/auth";
import { MEMBERSHIP_ROLE_LABELS, type MembershipRole } from "@/lib/types";
import { initials } from "@/lib/utils";

export default async function PortalDashboard() {
  const { email, profile } = await getAuth();

  if (!profile) {
    return (
      <div className="card p-8">
        <h1 className="text-xl font-bold text-brand-700">Welcome</h1>
        <p className="prose-content mt-3 text-sm">
          We couldn&apos;t find your member profile. Please contact Youth Insight if
          this seems wrong.
        </p>
      </div>
    );
  }

  const roleLabel = MEMBERSHIP_ROLE_LABELS[profile.role as MembershipRole] ?? profile.role;
  const pending = profile.status === "pending";
  const rejected = profile.status === "rejected";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-700">
          Assalamu alaikum, {profile.full_name.split(" ")[0] || "member"} 👋
        </h1>
        <p className="mt-1 text-sm text-muted">Here&apos;s your Youth Insight portal.</p>
      </div>

      {/* Status banner */}
      {pending && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <p className="font-semibold text-amber-800">
              {profile.code_verified ? "Awaiting approval" : "Finish your registration"}
            </p>
            <p className="mt-0.5 text-sm text-amber-700">
              {profile.code_verified
                ? "Your account is complete and is awaiting approval from your wing head. You'll get full access once approved."
                : "Your registration code hasn't been confirmed yet. Please complete the step from your sign-up email."}
            </p>
          </div>
        </div>
      )}
      {rejected && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <div>
            <p className="font-semibold text-red-800">Application not approved</p>
            <p className="mt-0.5 text-sm text-red-700">
              Please reach out to Youth Insight leadership for more information.
            </p>
          </div>
        </div>
      )}
      {profile.status === "approved" && (
        <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-semibold text-emerald-800">Active member</p>
            <p className="mt-0.5 text-sm text-emerald-700">
              Your account is active. Jazak Allah khair for being part of Youth Insight.
            </p>
          </div>
        </div>
      )}

      {/* Profile card */}
      <div className="card overflow-hidden">
        <div className="flex flex-col gap-5 bg-gradient-to-r from-brand-600 to-brand-500 p-6 text-white sm:flex-row sm:items-center">
          {profile.photo_url ? (
            <Image
              src={profile.photo_url}
              alt={profile.full_name}
              width={80}
              height={80}
              className="h-20 w-20 rounded-full border-4 border-white/30 object-cover"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/30 bg-white/15 text-2xl font-bold">
              {initials(profile.full_name)}
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-xl font-bold">{profile.full_name}</h2>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="badge bg-white/20 text-white">
                <Sparkles className="h-3.5 w-3.5" /> {roleLabel}
              </span>
              {profile.wing && (
                <span className="badge bg-white/20 capitalize text-white">
                  {profile.wing} wing
                </span>
              )}
              {(profile.is_admin || profile.is_super_admin) && (
                <span className="badge bg-accent-500 text-white">
                  {profile.is_super_admin ? "SuperAdmin" : "Admin"}
                </span>
              )}
            </div>
          </div>
          <Link href="/portal/profile" className="btn bg-white/15 text-white hover:bg-white/25">
            <UserCog className="h-4 w-4" /> Edit profile
          </Link>
        </div>

        <dl className="grid gap-x-8 gap-y-5 p-6 sm:grid-cols-2">
          <Detail icon={Mail} label="Email" value={profile.email || email || "-"} />
          <Detail icon={Phone} label="WhatsApp" value={profile.whatsapp || "-"} />
          <Detail icon={MapPin} label="City" value={profile.city || "-"} />
          <Detail
            icon={GraduationCap}
            label="University"
            value={profile.university || "-"}
          />
          <Detail label="Degree & semester" value={profile.degree_program || "-"} />
          <Detail label="Resident type" value={labelResident(profile.resident_type)} />
          <Detail label="Area of interest" value={profile.area_of_interest || "-"} />
          <Detail label="Skills" value={profile.skills || "-"} />
        </dl>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Link href="/events" className="card p-5 transition hover:shadow-md">
          <h3 className="font-bold text-brand-600">Upcoming events</h3>
          <p className="prose-content mt-1 text-sm">
            See what&apos;s happening across Youth Insight chapters.
          </p>
        </Link>
        <Link href="/resources" className="card p-5 transition hover:shadow-md">
          <h3 className="font-bold text-brand-600">Resources</h3>
          <p className="prose-content mt-1 text-sm">
            Prospectus, forms and recommended reading.
          </p>
        </Link>
      </div>
    </div>
  );
}

function labelResident(v: string | null) {
  if (v === "hostelite") return "Hostelite";
  if (v === "day_scholar") return "Day scholar";
  return v || "-";
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon?: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted">
        {Icon && <Icon className="h-3.5 w-3.5" />} {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
    </div>
  );
}
