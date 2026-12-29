import "server-only";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getCollection } from "./collections";
import { getSingleton } from "./singletons";
import { seedContent } from "@/lib/seed";
import type { Profile, SiteContentKey } from "@/lib/types";

export async function listRows(collectionKey: string): Promise<Record<string, unknown>[]> {
  const config = getCollection(collectionKey);
  if (!config || !isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const ascending = config.orderBy !== "published_date";
  const { data } = await supabase
    .from(config.table)
    .select("*")
    .order(config.orderBy, { ascending });
  return (data as Record<string, unknown>[]) ?? [];
}

export async function getRow(
  collectionKey: string,
  id: string,
): Promise<Record<string, unknown> | null> {
  const config = getCollection(collectionKey);
  if (!config || !isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data } = await supabase.from(config.table).select("*").eq("id", id).maybeSingle();
  return (data as Record<string, unknown>) ?? null;
}

export async function getSingletonValue(key: string): Promise<Record<string, unknown>> {
  const config = getSingleton(key);
  const fallback = (seedContent[key as SiteContentKey] ?? {}) as unknown as Record<
    string,
    unknown
  >;
  if (!config || !isSupabaseConfigured()) return fallback;
  const supabase = await createClient();
  const { data } = await supabase
    .from("site_content")
    .select("value")
    .eq("key", key)
    .maybeSingle();
  return { ...fallback, ...((data?.value as Record<string, unknown>) ?? {}) };
}

export async function listMembers(filter?: {
  status?: string;
  role?: string;
}): Promise<Profile[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  let q = supabase.from("profiles").select("*").order("created_at", { ascending: false });
  if (filter?.status) q = q.eq("status", filter.status);
  if (filter?.role) q = q.eq("role", filter.role);
  const { data } = await q;
  return (data as Profile[]) ?? [];
}

export async function getMember(id: string): Promise<Profile | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
  return (data as Profile) ?? null;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  handled: boolean;
  created_at: string;
}

export async function listMessages(): Promise<ContactMessage[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });
  return (data as ContactMessage[]) ?? [];
}

export interface RegistrationCode {
  id: string;
  code: string;
  email: string | null;
  user_id: string | null;
  used: boolean;
  created_at: string;
}

export async function listCodes(): Promise<RegistrationCode[]> {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("registration_codes")
    .select("*")
    .order("created_at", { ascending: false });
  return (data as RegistrationCode[]) ?? [];
}

export interface AdminStats {
  members: number;
  pending: number;
  messages: number;
  unhandledMessages: number;
  articles: number;
  chapters: number;
}

export async function getAdminStats(): Promise<AdminStats> {
  if (!isSupabaseConfigured()) {
    return { members: 0, pending: 0, messages: 0, unhandledMessages: 0, articles: 0, chapters: 0 };
  }
  const supabase = await createClient();
  const countOf = async (table: string, col?: string, val?: unknown) => {
    let q = supabase.from(table).select("*", { count: "exact", head: true });
    if (col) q = q.eq(col, val);
    const { count } = await q;
    return count ?? 0;
  };
  const [members, pending, messages, unhandledMessages, articles, chapters] = await Promise.all([
    countOf("profiles"),
    countOf("profiles", "status", "pending"),
    countOf("contact_messages"),
    countOf("contact_messages", "handled", false),
    countOf("articles"),
    countOf("chapters"),
  ]);
  return { members, pending, messages, unhandledMessages, articles, chapters };
}
