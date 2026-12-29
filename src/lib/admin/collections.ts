// Config-driven CRUD for every public-content collection.
// Each entry describes a Supabase table and the fields the admin can edit,
// which drives both the list view, the add/edit form, and the server actions.

export type FieldType =
  | "text"
  | "textarea"
  | "richtext"
  | "number"
  | "boolean"
  | "select"
  | "date"
  | "image"
  | "file"
  | "url";

export interface FieldDef {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  help?: string;
  options?: { value: string; label: string }[];
  /** show as a column in the list table */
  listColumn?: boolean;
  default?: string | number | boolean;
}

export interface CollectionConfig {
  key: string;
  table: string;
  label: string; // plural
  singular: string;
  icon: string; // lucide icon name (resolved in UI)
  description: string;
  orderBy: string;
  fields: FieldDef[];
  /** superadmin-only collection? */
  superAdminOnly?: boolean;
}

const sortField: FieldDef = {
  name: "sort",
  label: "Sort order",
  type: "number",
  default: 0,
  help: "Lower numbers appear first.",
};

export const COLLECTIONS: Record<string, CollectionConfig> = {
  figures: {
    key: "figures",
    table: "figures",
    label: "Figures",
    singular: "Figure",
    icon: "BarChart3",
    description: "The headline stats shown on the Home and About pages.",
    orderBy: "sort",
    fields: [
      { name: "value", label: "Value", type: "text", required: true, placeholder: "2500+", listColumn: true },
      { name: "label", label: "Label", type: "text", required: true, placeholder: "Volunteers", listColumn: true },
      sortField,
    ],
  },
  office_bearers: {
    key: "office_bearers",
    table: "office_bearers",
    label: "Office Bearers",
    singular: "Office Bearer",
    icon: "UserSquare2",
    description: "Central leadership shown on the Team page.",
    orderBy: "sort",
    fields: [
      { name: "name", label: "Name", type: "text", required: true, listColumn: true },
      { name: "role", label: "Role", type: "text", required: true, placeholder: "President", listColumn: true },
      { name: "photo_url", label: "Photo", type: "image", help: "A headshot works best. Square images look cleanest." },
      sortField,
    ],
  },
  departments: {
    key: "departments",
    table: "departments",
    label: "Departments",
    singular: "Department",
    icon: "Building2",
    description: "Departments and their heads on the Team page.",
    orderBy: "sort",
    fields: [
      { name: "name", label: "Department name", type: "text", required: true, listColumn: true },
      { name: "head", label: "Head", type: "text", listColumn: true },
      { name: "description", label: "Description", type: "textarea" },
      sortField,
    ],
  },
  advisors: {
    key: "advisors",
    table: "advisors",
    label: "Board of Advisors",
    singular: "Advisor",
    icon: "Award",
    description: "The Board of Advisors on the Team page.",
    orderBy: "sort",
    fields: [
      { name: "name", label: "Name", type: "text", required: true, listColumn: true },
      { name: "designation", label: "Designation", type: "text", placeholder: "CEO, Nayatel", listColumn: true },
      { name: "photo_url", label: "Photo", type: "image", help: "A headshot works best. Square images look cleanest." },
      sortField,
    ],
  },
  chapters: {
    key: "chapters",
    table: "chapters",
    label: "Chapters",
    singular: "Chapter",
    icon: "GraduationCap",
    description: "University chapters shown on the Chapters page.",
    orderBy: "sort",
    fields: [
      { name: "university", label: "University", type: "text", required: true, listColumn: true },
      { name: "president", label: "President", type: "text", listColumn: true },
      { name: "logo_url", label: "Logo / photo", type: "image", help: "University logo or a chapter photo." },
      { name: "active", label: "Active", type: "boolean", default: true, listColumn: true },
      sortField,
    ],
  },
  events: {
    key: "events",
    table: "events",
    label: "Events",
    singular: "Event",
    icon: "CalendarDays",
    description: "Upcoming and recent events on the Events page.",
    orderBy: "sort",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, listColumn: true },
      {
        name: "type",
        label: "Type",
        type: "select",
        default: "upcoming",
        listColumn: true,
        options: [
          { value: "upcoming", label: "Upcoming" },
          { value: "recent", label: "Recent" },
        ],
      },
      { name: "event_date", label: "Date", type: "date" },
      { name: "image_url", label: "Cover image", type: "image", help: "Shown on the event card and page." },
      { name: "description", label: "Description", type: "textarea" },
      sortField,
    ],
  },
  gallery: {
    key: "gallery",
    table: "gallery",
    label: "Gallery",
    singular: "Gallery image",
    icon: "Images",
    description: "Photos (with captions) shown in the Events & Gallery page.",
    orderBy: "sort",
    fields: [
      { name: "image_url", label: "Image", type: "image", required: true, help: "Upload a photo or paste a URL (get permission for photos of children).", listColumn: true },
      { name: "caption", label: "Caption", type: "text", listColumn: true },
      sortField,
    ],
  },
  resources: {
    key: "resources",
    table: "resources",
    label: "Resources",
    singular: "Resource",
    icon: "FolderOpen",
    description: "Downloads and links on the Resources page.",
    orderBy: "sort",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, listColumn: true },
      {
        name: "category",
        label: "Category",
        type: "select",
        default: "Other",
        listColumn: true,
        options: ["Prospectus", "Brochure", "Form", "Library", "Reading", "Other"].map((c) => ({ value: c, label: c })),
      },
      { name: "description", label: "Description", type: "textarea" },
      { name: "url", label: "File / link", type: "file", help: "Upload a document (PDF, Word, etc.) or paste a link such as /join.", placeholder: "https://… or /join" },
      sortField,
    ],
  },
  faqs: {
    key: "faqs",
    table: "faqs",
    label: "FAQs",
    singular: "FAQ",
    icon: "HelpCircle",
    description: "Frequently asked questions.",
    orderBy: "sort",
    fields: [
      { name: "question", label: "Question", type: "text", required: true, listColumn: true },
      { name: "answer", label: "Answer", type: "textarea", required: true },
      sortField,
    ],
  },
  articles: {
    key: "articles",
    table: "articles",
    label: "News & Articles",
    singular: "Article",
    icon: "Newspaper",
    description: "Blog posts and news shown on the News page.",
    orderBy: "published_date",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, listColumn: true },
      { name: "slug", label: "Slug", type: "text", required: true, placeholder: "my-article", help: "URL path: /news/<slug>", listColumn: true },
      { name: "author", label: "Author", type: "text", listColumn: true },
      { name: "published_date", label: "Published date", type: "date", required: true, listColumn: true },
      {
        name: "status",
        label: "Status",
        type: "select",
        default: "draft",
        listColumn: true,
        options: [
          { value: "draft", label: "Draft" },
          { value: "published", label: "Published" },
        ],
      },
      { name: "cover_image", label: "Cover image URL", type: "image" },
      { name: "excerpt", label: "Excerpt", type: "textarea", required: true, help: "Short summary shown in cards." },
      { name: "body", label: "Body", type: "richtext", required: true, help: "Use '## Heading' for headings and '- ' for bullet points. Blank lines separate paragraphs." },
      sortField,
    ],
  },
};

export function getCollection(key: string): CollectionConfig | null {
  return COLLECTIONS[key] ?? null;
}

export const COLLECTION_LIST = Object.values(COLLECTIONS);
