"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export async function logout() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}

const profileSchema = z.object({
  full_name: z.string().min(2).max(120),
  whatsapp: z.string().max(30),
  gender: z.string().max(20).optional().default(""),
  city: z.string().max(40).optional().default(""),
  university: z.string().max(120).optional().default(""),
  degree_program: z.string().max(120).optional().default(""),
  resident_type: z.string().max(40).optional().default(""),
  area_of_interest: z.string().max(40).optional().default(""),
  skills: z.string().max(400).optional().default(""),
  hours_available: z.string().max(40).optional().default(""),
  photo_url: z.string().max(500).optional().default(""),
});

export type ProfileUpdateResult = { ok: boolean; error?: string };

export async function updateProfile(
  _prev: ProfileUpdateResult | null,
  formData: FormData,
): Promise<ProfileUpdateResult> {
  if (!isSupabaseConfigured()) return { ok: false, error: "Not configured." };
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not signed in." };

  const parsed = profileSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }

  // Only self-editable fields - role/status/admin flags are never touched here.
  const { error } = await supabase
    .from("profiles")
    .update(parsed.data)
    .eq("id", user.id);
  if (error) return { ok: false, error: "Could not save your changes." };

  revalidatePath("/portal");
  revalidatePath("/portal/profile");
  return { ok: true };
}
