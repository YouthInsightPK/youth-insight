// Config for the singleton narrative blocks stored in site_content.
// Drives the admin "Content" editors.

export type SingletonFieldType = "text" | "textarea" | "list" | "image";

export interface SingletonField {
  name: string;
  label: string;
  type: SingletonFieldType;
  help?: string;
  placeholder?: string;
}

export interface SingletonConfig {
  key: string;
  label: string;
  description: string;
  icon: string;
  fields: SingletonField[];
}

export const SINGLETONS: Record<string, SingletonConfig> = {
  settings: {
    key: "settings",
    label: "Site Settings",
    description: "Organisation name, tagline, footer text and the top announcement bar.",
    icon: "Settings",
    fields: [
      { name: "org_name", label: "Organisation name", type: "text" },
      { name: "tagline", label: "Tagline", type: "text" },
      { name: "footer_about", label: "Footer about text", type: "textarea" },
      { name: "address", label: "Address", type: "text" },
      { name: "announcement", label: "Announcement bar", type: "text", help: "Leave empty to hide the top bar." },
    ],
  },
  home: {
    key: "home",
    label: "Home Page",
    description: "Hero, call-to-action buttons and the President's message.",
    icon: "Home",
    fields: [
      { name: "hero_subtitle", label: "Hero eyebrow", type: "text" },
      { name: "hero_title", label: "Hero title", type: "text" },
      { name: "hero_body", label: "Hero body", type: "textarea" },
      { name: "hero_image", label: "Hero background image", type: "image", help: "Shown behind the hero. Wide/landscape photos work best. Leave empty for the plain gradient." },
      { name: "primary_cta_label", label: "Primary button label", type: "text" },
      { name: "primary_cta_href", label: "Primary button link", type: "text" },
      { name: "secondary_cta_label", label: "Secondary button label", type: "text" },
      { name: "secondary_cta_href", label: "Secondary button link", type: "text" },
      { name: "president_name", label: "President name", type: "text" },
      { name: "president_title", label: "President title", type: "text" },
      { name: "president_message", label: "President message (paragraphs)", type: "list", help: "One paragraph per line." },
      { name: "coming_up", label: "Coming up (items)", type: "list" },
    ],
  },
  about: {
    key: "about",
    label: "About Page",
    description: "Who we are, history, vision, mission and objectives.",
    icon: "Info",
    fields: [
      { name: "who_we_are", label: "Who we are", type: "textarea" },
      { name: "what_we_do", label: "What we do", type: "textarea" },
      { name: "our_history", label: "Our history", type: "textarea" },
      { name: "our_vision", label: "Our vision", type: "textarea" },
      { name: "mission_intro", label: "Mission intro", type: "text" },
      { name: "mission", label: "Mission (points)", type: "list", help: "One per line. Use 'Label: text' for a bold label." },
      { name: "objectives_intro", label: "Objectives intro", type: "text" },
      { name: "objectives", label: "Objectives (points)", type: "list", help: "One per line. Use 'Label: text' for a bold label." },
      { name: "why_join", label: "Why join", type: "textarea" },
      { name: "how_organised", label: "How we are organised", type: "textarea" },
    ],
  },
  chapters_cta: {
    key: "chapters_cta",
    label: "Chapters - Start a chapter",
    description: "The 'Start a new chapter' call-to-action and contact info.",
    icon: "GraduationCap",
    fields: [
      { name: "heading", label: "Heading", type: "text" },
      { name: "body", label: "Body", type: "textarea" },
      { name: "contact_phone", label: "Contact phone", type: "text" },
      { name: "contact_email", label: "Contact email", type: "text" },
    ],
  },
  join: {
    key: "join",
    label: "Join Us Page",
    description: "The path into Youth Insight and who can join.",
    icon: "UserPlus",
    fields: [
      { name: "intro", label: "Intro heading", type: "text" },
      { name: "steps", label: "Steps", type: "list", help: "One step per line." },
      { name: "who_can_join", label: "Who can join", type: "textarea" },
    ],
  },
  faq_intro: {
    key: "faq_intro",
    label: "FAQ - Quick answers",
    description: "The three quick answers shown on the Contact page.",
    icon: "HelpCircle",
    fields: [
      { name: "what_is", label: "What is Youth Insight?", type: "textarea" },
      { name: "what_gain", label: "What will I gain?", type: "textarea" },
      { name: "who_how", label: "Who can join, and how?", type: "text" },
    ],
  },
  contact: {
    key: "contact",
    label: "Contact Details",
    description: "Phone numbers, email and social handles.",
    icon: "Phone",
    fields: [
      { name: "phones", label: "Phone numbers", type: "list", help: "One per line." },
      { name: "email", label: "Email", type: "text" },
      { name: "instagram", label: "Instagram handle", type: "text", placeholder: "youthinsightpk" },
      { name: "facebook", label: "Facebook handle", type: "text" },
      { name: "linkedin", label: "LinkedIn handle", type: "text" },
    ],
  },
  resources_intro: {
    key: "resources_intro",
    label: "Resources - Intro",
    description: "Intro text on the Resources page.",
    icon: "FolderOpen",
    fields: [{ name: "intro", label: "Intro", type: "textarea" }],
  },
  backgrounds: {
    key: "backgrounds",
    label: "Section Backgrounds",
    description:
      "The background photos behind the page headers and the home-page bands. Wide/landscape photos work best; leave a field empty to fall back to a plain colour.",
    icon: "Images",
    fields: [
      { name: "home_events", label: "Home - Upcoming events band", type: "image" },
      { name: "home_cta", label: "Home - Join call-to-action band", type: "image" },
      { name: "about", label: "About page header", type: "image" },
      { name: "team", label: "Team page header", type: "image" },
      { name: "events", label: "Events page header", type: "image" },
      { name: "resources", label: "Resources page header", type: "image" },
      { name: "join", label: "Join page header", type: "image" },
      { name: "chapters", label: "Chapters page header", type: "image" },
      { name: "contact", label: "Contact page header", type: "image" },
    ],
  },
};

export function getSingleton(key: string): SingletonConfig | null {
  return SINGLETONS[key] ?? null;
}

export const SINGLETON_LIST = Object.values(SINGLETONS);
