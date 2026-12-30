import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Download, FileText, Library, Newspaper } from "lucide-react";
import { getBackgrounds, getResources, getResourcesIntro } from "@/lib/content";
import { PageHeader, Badge } from "@/components/ui";
import type { ResourceCategory } from "@/lib/types";

export const metadata: Metadata = {
  title: "Resources",
  description: "Download our prospectus, brochures and forms, and explore our library.",
};

const ICONS: Record<ResourceCategory, typeof FileText> = {
  Prospectus: FileText,
  Brochure: Newspaper,
  Form: FileText,
  Library: Library,
  Reading: BookOpen,
  Other: FileText,
};

export default async function ResourcesPage() {
  const [resources, intro, bg] = await Promise.all([
    getResources(),
    getResourcesIntro(),
    getBackgrounds(),
  ]);

  return (
    <>
      <PageHeader
        image={bg.resources}
        eyebrow="Resources"
        title="Everything in one place"
        description={intro.intro}
      />

      <section className="container-px py-12 sm:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((r) => {
            const Icon = ICONS[r.category] ?? FileText;
            const external = r.url.startsWith("http");
            return (
              <div key={r.id} className="card flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                    <Icon className="h-6 w-6" />
                  </div>
                  <Badge color="accent">{r.category}</Badge>
                </div>
                <h3 className="mt-4 font-bold text-ink">{r.title}</h3>
                <p className="prose-content mt-2 flex-1 text-sm">{r.description}</p>
                {external ? (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline mt-5"
                  >
                    <Download className="h-4 w-4" /> Open
                  </a>
                ) : (
                  <Link href={r.url} className="btn-outline mt-5">
                    Open
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
