"use server";

import { getAuth, isStaff } from "@/lib/auth";
import { createServiceClient } from "@/lib/supabase/service";
import { hasServiceRole, isSupabaseConfigured } from "@/lib/supabase/config";

export type UploadResult =
  | { ok: true; url: string; name: string }
  | { ok: false; error: string };

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

const ALLOWED = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  "text/plain",
  "text/csv",
]);

function safeName(name: string): string {
  const dot = name.lastIndexOf(".");
  const base =
    (dot > 0 ? name.slice(0, dot) : name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "file";
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  return ext ? `${base}.${ext}` : base;
}

export async function uploadMedia(formData: FormData): Promise<UploadResult> {
  const auth = await getAuth();
  if (!isStaff(auth.profile)) return { ok: false, error: "Not authorised." };
  if (!isSupabaseConfigured() || !hasServiceRole()) {
    return { ok: false, error: "Storage is not configured (service-role key required)." };
  }

  const file = formData.get("file");
  const folder =
    String(formData.get("folder") ?? "uploads").replace(/[^a-z0-9/_-]/gi, "") || "uploads";

  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, error: "Choose a file to upload." };
  }
  if (file.size > MAX_BYTES) {
    return { ok: false, error: "File is too large (max 10 MB)." };
  }
  if (file.type && !ALLOWED.has(file.type)) {
    return { ok: false, error: "Unsupported file type. Use an image or a document." };
  }

  const svc = createServiceClient();
  const path = `${folder}/${Date.now()}-${safeName(file.name || "file")}`;
  const bytes = new Uint8Array(await file.arrayBuffer());

  const { error } = await svc.storage.from("media").upload(path, bytes, {
    contentType: file.type || "application/octet-stream",
    upsert: false,
  });
  if (error) {
    const msg = /bucket.*not.*found|does not exist/i.test(error.message)
      ? "The 'media' storage bucket is missing. Run migration 0002_media.sql in Supabase."
      : error.message;
    return { ok: false, error: msg };
  }

  const { data } = svc.storage.from("media").getPublicUrl(path);
  return { ok: true, url: data.publicUrl, name: file.name || "file" };
}
