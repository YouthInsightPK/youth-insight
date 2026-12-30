// ---------------------------------------------------------------------------
// Youth Insight - domain & content types
// Everything the public site renders is modelled here so it can be managed
// from the Admin / SuperAdmin portals.
// ---------------------------------------------------------------------------

export type ID = string;

// ---- Collections (repeating items, each a row the admin can CRUD) ----------

export interface Figure {
  id: ID;
  label: string;
  value: string;
  sort: number;
}

export interface OfficeBearer {
  id: ID;
  role: string;
  name: string;
  photo_url?: string;
  sort: number;
}

export interface Department {
  id: ID;
  name: string;
  head: string;
  description: string;
  sort: number;
}

export interface Advisor {
  id: ID;
  name: string;
  designation: string;
  photo_url?: string;
  sort: number;
}

export interface Chapter {
  id: ID;
  university: string;
  president: string;
  logo_url?: string;
  active: boolean;
  sort: number;
}

export type EventType = "upcoming" | "recent";

export interface EventItem {
  id: ID;
  title: string;
  type: EventType;
  event_date: string | null;
  image_url?: string;
  description: string | null;
  sort: number;
}

export interface GalleryItem {
  id: ID;
  image_url: string;
  caption: string;
  sort: number;
}

export type ArticleStatus = "draft" | "published";

export interface Article {
  id: ID;
  title: string;
  slug: string;
  author: string;
  published_date: string;
  excerpt: string;
  cover_image: string | null;
  body: string; // simple markdown-ish (## / - / paragraphs)
  status: ArticleStatus;
  sort: number;
}

export type ResourceCategory =
  | "Prospectus"
  | "Brochure"
  | "Form"
  | "Library"
  | "Reading"
  | "Other";

export interface ResourceItem {
  id: ID;
  title: string;
  description: string;
  category: ResourceCategory;
  url: string;
  sort: number;
}

export interface Faq {
  id: ID;
  question: string;
  answer: string;
  sort: number;
}

// ---- Singletons (narrative blocks stored under a key in site_content) ------

export interface SiteSettings {
  org_name: string;
  tagline: string;
  footer_about: string;
  address: string;
  announcement: string; // top bar; empty hides it
}

export interface HomeContent {
  hero_title: string;
  hero_subtitle: string;
  hero_body: string;
  hero_image: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  president_name: string;
  president_title: string;
  president_message: string[];
  coming_up: string[];
}

export interface AboutContent {
  who_we_are: string;
  what_we_do: string;
  our_history: string;
  our_vision: string;
  mission_intro: string;
  mission: string[];
  objectives_intro: string;
  objectives: string[];
  why_join: string;
  how_organised: string;
}

export interface ChaptersCta {
  heading: string;
  body: string;
  contact_phone: string;
  contact_email: string;
}

export interface JoinContent {
  intro: string;
  steps: string[];
  who_can_join: string;
}

export interface FaqIntro {
  what_is: string;
  what_gain: string;
  who_how: string;
}

export interface ContactContent {
  phones: string[];
  email: string;
  instagram: string;
  facebook: string;
  linkedin: string;
}

export interface ResourcesIntro {
  intro: string;
}

// Map of singleton content keys to their shapes.
export interface BackgroundsContent {
  home_events: string;
  home_cta: string;
  about: string;
  team: string;
  events: string;
  resources: string;
  join: string;
  chapters: string;
  contact: string;
}

export interface SiteContentMap {
  settings: SiteSettings;
  home: HomeContent;
  about: AboutContent;
  chapters_cta: ChaptersCta;
  join: JoinContent;
  faq_intro: FaqIntro;
  contact: ContactContent;
  resources_intro: ResourcesIntro;
  backgrounds: BackgroundsContent;
}

export type SiteContentKey = keyof SiteContentMap;

// ---- Membership / users ----------------------------------------------------

export type MembershipRole =
  | "volunteer"
  | "member"
  | "associate"
  | "provisional"
  | "executive";

export type Wing = "west" | "east" | "central";

export type ApplicationStatus = "pending" | "approved" | "rejected";

export const MEMBERSHIP_ROLE_LABELS: Record<MembershipRole, string> = {
  volunteer: "Volunteer",
  member: "Member",
  associate: "Associate",
  provisional: "Provisional Member",
  executive: "Executive Member",
};

// Roles that may self-register immediately via code.
export const SELF_SERVE_ROLES: MembershipRole[] = [];
// Every applicant role requires admin/wing-head approval before they can log in.
export const APPROVAL_ROLES: MembershipRole[] = [
  "volunteer",
  "member",
  "associate",
  "provisional",
  "executive",
];

export interface Profile {
  id: ID; // == auth user id
  full_name: string;
  whatsapp: string;
  email: string;
  gender: string | null;
  city: string | null;
  university: string | null;
  degree_program: string | null;
  semester: string | null;
  resident_type: string | null; // hostelite | day_scholar
  area_of_interest: string | null; // Media | R&D | Finance | Library | Events
  motivation: string | null;
  consent: boolean;
  skills: string | null;
  prev_experience: string | null;
  hours_available: string | null;
  how_heard: string | null;
  photo_url: string | null;
  role: MembershipRole;
  wing: Wing | null;
  status: ApplicationStatus;
  is_admin: boolean;
  is_super_admin: boolean;
  code_verified: boolean;
  created_at: string;
  approved_by?: string | null;
  approved_at?: string | null;
}

export const AREA_OF_INTEREST_OPTIONS = [
  "Media",
  "R&D",
  "Finance",
  "Library",
  "Events",
] as const;
