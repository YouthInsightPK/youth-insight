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
  if ((field.type === "date" || field.type === "image" || field.type === "url") && s === "") {
    return null;
  }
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

// Admin/SuperAdmin flags — super admin only, via service role.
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
