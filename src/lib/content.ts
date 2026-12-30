import "server-only";
import { createClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/config";
import {
  seedAdvisors,
  seedArticles,
  seedChapters,
  seedContent,
  seedDepartments,
  seedEvents,
  seedFaqs,
  seedFigures,
  seedGallery,
  seedOfficeBearers,
  seedResources,
} from "./seed";
import type {
  Advisor,
  Article,
  Chapter,
  Department,
  EventItem,
  Faq,
  Figure,
  GalleryItem,
  OfficeBearer,
  ResourceItem,
  SiteContentKey,
  SiteContentMap,
} from "./types";

// ---------------------------------------------------------------------------
// Data access with graceful fallback to seed content.
// If Supabase isn't configured (or a query fails) the public site still
// renders using the brief's default content.
// ---------------------------------------------------------------------------

async function fetchCollection<T>(
  table: string,
  seed: T[],
  opts: { orderBy?: string } = {},
): Promise<T[]> {
  if (!isSupabaseConfigured()) return seed;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from(table)
      .select("*")
      .order(opts.orderBy ?? "sort", { ascending: true });
    if (error || !data || data.length === 0) return seed;
    return data as T[];
  } catch {
    return seed;
  }
}

async function fetchSingleton<K extends SiteContentKey>(
  key: K,
): Promise<SiteContentMap[K]> {
  const fallback = seedContent[key];
  if (!isSupabaseConfigured()) return fallback;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("site_content")
      .select("value")
      .eq("key", key)
      .maybeSingle();
    if (error || !data?.value) return fallback;
    // merge so new fields always have a default
    return { ...fallback, ...(data.value as object) } as SiteContentMap[K];
  } catch {
    return fallback;
  }
}

// ---- Singletons ----
export const getSettings = () => fetchSingleton("settings");
export const getHome = () => fetchSingleton("home");
export const getAbout = () => fetchSingleton("about");
export const getChaptersCta = () => fetchSingleton("chapters_cta");
export const getJoin = () => fetchSingleton("join");
export const getFaqIntro = () => fetchSingleton("faq_intro");
export const getContact = () => fetchSingleton("contact");
export const getResourcesIntro = () => fetchSingleton("resources_intro");
export const getBackgrounds = () => fetchSingleton("backgrounds");

// ---- Collections ----
export const getFigures = () => fetchCollection<Figure>("figures", seedFigures);
export const getOfficeBearers = () =>
  fetchCollection<OfficeBearer>("office_bearers", seedOfficeBearers);
export const getDepartments = () =>
  fetchCollection<Department>("departments", seedDepartments);
export const getAdvisors = () => fetchCollection<Advisor>("advisors", seedAdvisors);
export const getChapters = () => fetchCollection<Chapter>("chapters", seedChapters);
export const getEvents = () => fetchCollection<EventItem>("events", seedEvents);
export const getGallery = () => fetchCollection<GalleryItem>("gallery", seedGallery);
export const getResources = () =>
  fetchCollection<ResourceItem>("resources", seedResources);
export const getFaqs = () => fetchCollection<Faq>("faqs", seedFaqs);

export async function getArticles(includeDrafts = false): Promise<Article[]> {
  const all = await fetchCollection<Article>("articles", seedArticles, {
    orderBy: "published_date",
  });
  // Newest first; only published for the public site.
  const sorted = [...all].sort(
    (a, b) =>
      new Date(b.published_date).getTime() - new Date(a.published_date).getTime(),
  );
  return includeDrafts ? sorted : sorted.filter((a) => a.status === "published");
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const all = await getArticles(true);
  return all.find((a) => a.slug === slug) ?? null;
}
