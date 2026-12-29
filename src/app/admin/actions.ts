"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/service";
import { getAuth, isStaff } from "@/lib/auth";
import { hasServiceRole } from "@/lib/supabase/config";
import { getCollection, type FieldDef } from "@/lib/admin/collections";
import { getSingleton } from "@/lib/admin/singletons";

export type ActionResult = { ok: boolean; error?: string; message?: string };

async function requireStaff() {
  const auth = await getAuth();
  if (!isStaff(auth.profile)) throw new Error("Not authorised");
  return auth;
}
async function requireSuperAdmin() {
  const auth = await getAuth();
  if (!auth.profile?.is_super_admin) throw new Error("Not authorised");
  return auth;
}

function coerce(field: FieldDef, raw: FormDataEntryValue | null): unknown {
  if (field.type === "boolean") return raw === "on" || raw === "true";
  const s = typeof raw === "string" ? raw : "";
  if (field.type === "number") return s === "" ? (field.default ?? 0) : Number(s);
  if (field.type === "date") return s === "" ? null : s;
  // image / file / url / text: store the string (empty string when cleared).
  return s;
}

// --- Generic collection CRUD ------------------------------------------------

export async function upsertRow(
  collectionKey: string,
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await requireStaff();
  } catch {
    return { ok: false, error: "Not authorised." };
  }
  const config = getCollection(collectionKey);
  if (!config) return { ok: false, error: "Unknown collection." };

  const id = (formData.get("id") as string) || null;
  const payload: Record<string, unknown> = {};
  for (const field of config.fields) {
    payload[field.name] = coerce(field, formData.get(field.name));
  }
  // required check
  for (const field of config.fields) {
    if (field.required && (payload[field.name] === "" || payload[field.name] == null)) {
      return { ok: false, error: `${field.label} is required.` };
    }
  }

  const supabase = await createClient();
  const res = id
    ? await supabase.from(config.table).update(payload).eq("id", id)
    : await supabase.from(config.table).insert(payload);

  if (res.error) {
    const msg = /duplicate|unique/i.test(res.error.message)
      ? "A record with that unique value (e.g. slug) already exists."
      : res.error.message;
    return { ok: false, error: msg };
  }

  revalidatePath(`/admin/collections/${collectionKey}`);
  revalidatePathsForCollection(collectionKey);
  return { ok: true, message: id ? "Updated." : "Created." };
}

export async function deleteRow(collectionKey: string, id: string): Promise<ActionResult> {
  try {
    await requireStaff();
  } catch {
    return { ok: false, error: "Not authorised." };
  }
  const config = getCollection(collectionKey);
  if (!config) return { ok: false, error: "Unknown collection." };
  const supabase = await createClient();
  const { error } = await supabase.from(config.table).delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath(`/admin/collections/${collectionKey}`);
  revalidatePathsForCollection(collectionKey);
  return { ok: true };
}

function revalidatePathsForCollection(key: string) {
  const map: Record<string, string[]> = {
    figures: ["/", "/about"],
    office_bearers: ["/team"],
    departments: ["/team"],
    advisors: ["/team"],
    chapters: ["/chapters"],
    events: ["/events", "/"],
    gallery: ["/events"],
    resources: ["/resources"],
    faqs: ["/faqs"],
    articles: ["/news", "/"],
  };
  (map[key] ?? []).forEach((p) => revalidatePath(p));
}

// --- Singletons -------------------------------------------------------------

export async function saveSingleton(
  key: string,
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await requireStaff();
  } catch {
    return { ok: false, error: "Not authorised." };
  }
  const config = getSingleton(key);
  if (!config) return { ok: false, error: "Unknown content block." };

  const value: Record<string, unknown> = {};
  for (const field of config.fields) {
    const raw = (formData.get(field.name) as string) ?? "";
    if (field.type === "list") {
      value[field.name] = raw
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
    } else {
      value[field.name] = raw;
    }
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("site_content")
    .upsert({ key, value }, { onConflict: "key" });
  if (error) return { ok: false, error: error.message };

  // Content appears across the site; revalidate broadly.
  ["/", "/about", "/chapters", "/join", "/contact", "/faqs", "/resources"].forEach((p) =>
    revalidatePath(p),
  );
  return { ok: true, message: "Saved." };
}

// --- Member management ------------------------------------------------------

export async function setMemberStatus(
  id: string,
  status: "approved" | "rejected" | "pending",
): Promise<ActionResult> {
  let auth;
  try {
    auth = await requireStaff();
  } catch {
    return { ok: false, error: "Not authorised." };
  }
  const supabase = await createClient();
  const patch: Record<string, unknown> = { status };
  if (status === "approved") {
    patch.approved_by = auth.userId;
    patch.approved_at = new Date().toISOString();
  }
  const { error } = await supabase.from("profiles").update(patch).eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/members");
  revalidatePath("/admin");
  return { ok: true };
}

export async function updateMember(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await requireStaff();
  } catch {
    return { ok: false, error: "Not authorised." };
  }
  const id = formData.get("id") as string;
  if (!id) return { ok: false, error: "Missing member." };

  const role = formData.get("role") as string;
  const wingRaw = formData.get("wing") as string;
  const status = formData.get("status") as string;

  const patch: Record<string, unknown> = {
    role,
    wing: wingRaw || null,
    status,
  };

  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update(patch).eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/members");
  revalidatePath(`/admin/members/${id}`);
  return { ok: true, message: "Member updated." };
}

// Admin/SuperAdmin flags - super admin only, via service role.
export async function setAdminFlags(
  id: string,
  isAdmin: boolean,
  isSuperAdmin: boolean,
): Promise<ActionResult> {
  try {
    await requireSuperAdmin();
  } catch {
    return { ok: false, error: "Only a SuperAdmin can change roles." };
  }
  if (!hasServiceRole()) return { ok: false, error: "Service role key required for this action." };
  const svc = createServiceClient();
  const { error } = await svc
    .from("profiles")
    .update({ is_admin: isAdmin || isSuperAdmin, is_super_admin: isSuperAdmin })
    .eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/users");
  return { ok: true, message: "Roles updated." };
}

// Create a new Admin or SuperAdmin account. SuperAdmin only.
export async function createStaffUser(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    await requireSuperAdmin();
  } catch {
    return { ok: false, error: "Only a SuperAdmin can create staff accounts." };
  }
  if (!hasServiceRole()) return { ok: false, error: "Service role key required for this action." };

  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const level = String(formData.get("level") ?? "admin");

  if (fullName.length < 2) return { ok: false, error: "Enter the person's full name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Enter a valid email." };
  if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
  if (level !== "admin" && level !== "superadmin") {
    return { ok: false, error: "Choose Admin or SuperAdmin." };
  }
  const isSuper = level === "superadmin";

  const svc = createServiceClient();
  const { data: created, error: createErr } = await svc.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });
  if (createErr || !created.user) {
    const msg = /already registered|exists/i.test(createErr?.message ?? "")
      ? "An account with this email already exists. Grant them a role from the table below instead."
      : createErr?.message ?? "Could not create the account.";
    return { ok: false, error: msg };
  }

  const { error: profErr } = await svc.from("profiles").insert({
    id: created.user.id,
    full_name: fullName,
    email,
    role: "executive",
    status: "approved",
    consent: true,
    is_admin: true,
    is_super_admin: isSuper,
    code_verified: true,
  });
  if (profErr) {
    await svc.auth.admin.deleteUser(created.user.id).catch(() => {});
    return { ok: false, error: "Could not save the profile. Please try again." };
  }

  revalidatePath("/admin/users");
  revalidatePath("/admin/members");
  return { ok: true, message: `${isSuper ? "SuperAdmin" : "Admin"} account created for ${email}.` };
}

export async function deleteMember(id: string): Promise<ActionResult> {
  try {
    await requireSuperAdmin();
  } catch {
    return { ok: false, error: "Only a SuperAdmin can delete members." };
  }
  if (!hasServiceRole()) return { ok: false, error: "Service role key required." };
  const svc = createServiceClient();
  const { error } = await svc.auth.admin.deleteUser(id); // cascades to profile
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/members");
  revalidatePath("/admin/users");
  return { ok: true };
}

// --- Contact messages -------------------------------------------------------

export async function setMessageHandled(id: string, handled: boolean): Promise<ActionResult> {
  try {
    await requireStaff();
  } catch {
    return { ok: false, error: "Not authorised." };
  }
  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").update({ handled }).eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/messages");
  return { ok: true };
}

export async function deleteMessage(id: string): Promise<ActionResult> {
  try {
    await requireStaff();
  } catch {
    return { ok: false, error: "Not authorised." };
  }
  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/messages");
  return { ok: true };
}
