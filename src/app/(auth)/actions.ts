"use server";

import { z } from "zod";
import { createServiceClient } from "@/lib/supabase/service";
import { createClient } from "@/lib/supabase/server";
import { hasServiceRole, isSupabaseConfigured } from "@/lib/supabase/config";
import { sendRegistrationCodeEmail } from "@/lib/email";
import {
  APPROVAL_ROLES,
  type ApplicationStatus,
  type MembershipRole,
} from "@/lib/types";

// ---------------------------------------------------------------------------

function genCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++)
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `YI-${out}`;
}

function superAdminEmails(): string[] {
  return (process.env.SUPERADMIN_EMAILS ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

// True once at least one SuperAdmin profile exists. Used to lock the one-time
// bootstrap so the /admin-setup page self-disables after first use.
async function superAdminExists(): Promise<boolean> {
  if (!hasServiceRole()) return false;
  const svc = createServiceClient();
  const { count } = await svc
    .from("profiles")
    .select("id", { count: "exact", head: true })
    .eq("is_super_admin", true);
  return (count ?? 0) > 0;
}

export type BootstrapStatus = "available" | "no_service" | "no_emails" | "exists";

export async function bootstrapStatus(): Promise<BootstrapStatus> {
  if (!isSupabaseConfigured() || !hasServiceRole()) return "no_service";
  if (superAdminEmails().length === 0) return "no_emails";
  if (await superAdminExists()) return "exists";
  return "available";
}

const roleEnum = z.enum([
  "volunteer",
  "member",
  "associate",
  "provisional",
  "executive",
]);

// Fields present on every sign-up.
const baseFields = {
  role: roleEnum,
  full_name: z.string().min(2, "Enter your full name").max(120),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  semester: z.string().optional().default(""),
  skills: z.string().optional().default(""),
  prev_experience: z.string().optional().default(""),
  hours_available: z.string().optional().default(""),
  how_heard: z.string().optional().default(""),
};

// Regular applicants: the full application is required.
const applicantSchema = z.object({
  ...baseFields,
  consent: z.literal("on", { message: "Consent is required to proceed" }),
  whatsapp: z.string().min(6, "Enter your WhatsApp number").max(30),
  gender: z.string().min(1, "Select your gender"),
  city: z.string().min(1, "Select your city"),
  university: z.string().min(2, "Enter your university or college"),
  degree_program: z.string().min(1, "Enter your degree program and semester"),
  resident_type: z.string().min(1, "Select hostelite or day scholar"),
  area_of_interest: z.string().min(1, "Choose an area of interest"),
  motivation: z.string().min(5, "Tell us why you want to join"),
});

// Administrator setup (allow-listed emails only): just the essentials.
const adminSchema = z.object({
  ...baseFields,
  consent: z.string().optional().default("off"),
  whatsapp: z.string().max(30).optional().default(""),
  gender: z.string().optional().default(""),
  city: z.string().optional().default(""),
  university: z.string().optional().default(""),
  degree_program: z.string().optional().default(""),
  resident_type: z.string().optional().default(""),
  area_of_interest: z.string().optional().default(""),
  motivation: z.string().optional().default(""),
});

export type RegisterResult =
  | {
      ok: true;
      code: string; // empty when the code was emailed (not revealed in the browser)
      email: string;
      role: MembershipRole;
      needsApproval: boolean;
      autoActive: boolean; // true for SuperAdmins: account is active immediately
      emailed: boolean; // true when the code was delivered by email
    }
  | { ok: false; error: string };

export async function registerUser(
  _prev: RegisterResult | null,
  formData: FormData,
): Promise<RegisterResult> {
  const raw = Object.fromEntries(formData.entries());
  const adminSetup = raw.admin_setup === "1";
  const emailLower = String(raw.email ?? "").trim().toLowerCase();

  // Administrator setup is the one-time bootstrap for the very first SuperAdmin.
  // It is restricted to allow-listed emails AND only works until a SuperAdmin
  // exists - after that, further admins are created from inside the portal.
  if (adminSetup) {
    if (!superAdminEmails().includes(emailLower)) {
      return {
        ok: false,
        error: "This email is not an approved administrator email.",
      };
    }
    if (await superAdminExists()) {
      return {
        ok: false,
        error:
          "Setup is already complete. Ask a SuperAdmin to create your account from the admin portal.",
      };
    }
  }

  const parsed = (adminSetup ? adminSchema : applicantSchema).safeParse(raw);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  const d = parsed.data;

  if (!isSupabaseConfigured() || !hasServiceRole()) {
    return {
      ok: false,
      error:
        "Sign-up is not available yet - connect Supabase (and the service-role key) to enable accounts. See SETUP.md.",
    };
  }

  const svc = createServiceClient();
  const email = d.email.toLowerCase();
  const isSuper = superAdminEmails().includes(email);
  const needsApproval = APPROVAL_ROLES.includes(d.role);

  // 1) Create the auth user (auto-confirmed so they can log in right away).
  const { data: created, error: createErr } = await svc.auth.admin.createUser({
    email,
    password: d.password,
    email_confirm: true,
    user_metadata: { full_name: d.full_name },
  });
  if (createErr || !created.user) {
    const msg = /already registered|exists/i.test(createErr?.message ?? "")
      ? "An account with this email already exists. Please log in instead."
      : createErr?.message ?? "Could not create your account.";
    return { ok: false, error: msg };
  }
  const userId = created.user.id;

  // 2) Insert the profile.
  const code = genCode();
  const status: ApplicationStatus = isSuper
    ? "approved"
    : needsApproval
      ? "pending"
      : "pending"; // self-serve becomes approved after code verification

  const { error: profErr } = await svc.from("profiles").insert({
    id: userId,
    full_name: d.full_name,
    email,
    whatsapp: d.whatsapp,
    gender: d.gender,
    city: d.city,
    university: d.university,
    degree_program: d.degree_program,
    semester: d.semester,
    resident_type: d.resident_type,
    area_of_interest: d.area_of_interest,
    motivation: d.motivation,
    consent: true,
    skills: d.skills,
    prev_experience: d.prev_experience,
    hours_available: d.hours_available,
    how_heard: d.how_heard,
    role: d.role,
    status,
    is_admin: isSuper,
    is_super_admin: isSuper,
    code_verified: isSuper,
  });
  if (profErr) {
    // roll back the auth user so the email can be retried
    await svc.auth.admin.deleteUser(userId).catch(() => {});
    return { ok: false, error: "Could not save your profile. Please try again." };
  }

  // 3) Create the registration code.
  await svc.from("registration_codes").insert({
    code,
    email,
    user_id: userId,
    used: isSuper,
  });

  // 4) Email the code. SuperAdmins skip the code step entirely. If email is
  // not configured (or fails), we fall back to showing the code on screen.
  let emailed = false;
  if (!isSuper) {
    const r = await sendRegistrationCodeEmail(email, code, d.full_name);
    emailed = r.sent;
  }

  return {
    ok: true,
    // Don't reveal the code in the browser once it has been emailed.
    code: emailed ? "" : code,
    email,
    role: d.role,
    needsApproval,
    autoActive: isSuper,
    emailed,
  };
}

// ---------------------------------------------------------------------------

const verifySchema = z.object({
  email: z.string().email(),
  code: z.string().min(3),
});

export type VerifyResult =
  | { ok: true; status: ApplicationStatus; needsApproval: boolean }
  | { ok: false; error: string };

export async function verifyCode(
  _prev: VerifyResult | null,
  formData: FormData,
): Promise<VerifyResult> {
  const parsed = verifySchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) return { ok: false, error: "Enter the code you received." };
  const email = parsed.data.email.toLowerCase();
  const code = parsed.data.code.trim().toUpperCase();

  if (!hasServiceRole()) return { ok: false, error: "Service unavailable." };
  const svc = createServiceClient();

  const { data: rec } = await svc
    .from("registration_codes")
    .select("*")
    .eq("email", email)
    .eq("code", code)
    .maybeSingle();

  if (!rec) return { ok: false, error: "That code doesn't match. Please check and try again." };

  const { data: profile } = await svc
    .from("profiles")
    .select("role, status")
    .eq("id", rec.user_id)
    .maybeSingle();

  const needsApproval = profile
    ? APPROVAL_ROLES.includes(profile.role as MembershipRole)
    : false;
  const newStatus: ApplicationStatus = needsApproval ? "pending" : "approved";

  await svc.from("registration_codes").update({ used: true }).eq("id", rec.id);
  await svc
    .from("profiles")
    .update({ code_verified: true, status: newStatus })
    .eq("id", rec.user_id);

  return { ok: true, status: newStatus, needsApproval };
}

// ---------------------------------------------------------------------------

export async function signOut() {
  if (!isSupabaseConfigured()) return;
  const supabase = await createClient();
  await supabase.auth.signOut();
}
