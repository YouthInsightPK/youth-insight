import "server-only";
import { cache } from "react";
import { createClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/config";
import type { Profile } from "./types";

export interface AuthState {
  userId: string | null;
  email: string | null;
  profile: Profile | null;
}

/**
 * Resolve the current signed-in user and their profile.
 * Cached per-request. Returns empty state when Supabase isn't configured.
 */
export const getAuth = cache(async (): Promise<AuthState> => {
  if (!isSupabaseConfigured()) {
    return { userId: null, email: null, profile: null };
  }
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return { userId: null, email: null, profile: null };

    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    return {
      userId: user.id,
      email: user.email ?? null,
      profile: (profile as Profile) ?? null,
    };
  } catch {
    return { userId: null, email: null, profile: null };
  }
});

export function isStaff(p: Profile | null): boolean {
  return Boolean(p && (p.is_admin || p.is_super_admin));
}

export function canAccessPortal(p: Profile | null): boolean {
  // Approved members (any tier) + staff can use the portal.
  if (!p) return false;
  if (isStaff(p)) return true;
  return p.status === "approved";
}
