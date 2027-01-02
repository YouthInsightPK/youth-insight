import type { Metadata } from "next";
import { GraduationCap, Mail, Phone, Plus } from "lucide-react";
import { getBackgrounds, getChapters, getChaptersCta } from "@/lib/content";
import { PageHeader, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Chapters",
  description: "Active Youth Insight chapters across universities, and how to start your own.",
};

export default async function ChaptersPage() {
  const [chapters, cta, bg] = await Promise.all([
    getChapters(),
    getChaptersCta(),
    getBackgrounds(),
  ]);
  const active = chapters.filter((c) => c.active);

  return (
    <>
      <PageHeader
        image={bg.chapters}
        eyebrow="Chapters"
        title="Active across the twin cities"
        description={`Youth Insight runs ${active.length}+ university chapters, each led by a student President who sets the chapter's own hierarchy.`}
      />

      <section className="container-px py-12 sm:py-16">
        <SectionHeading eyebrow="Active Chapters" title="Where you'll find us" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {active.map((c) => (
            <div
              key={c.id}
              className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {c.logo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.logo_url}
                  alt={c.university}
                  className="h-12 w-12 shrink-0 rounded-xl border border-brand-100 bg-white object-contain p-1"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500">
                  <GraduationCap className="h-6 w-6" />
                </div>
              )}
              <div className="min-w-0">
                <h3 className="truncate font-bold text-ink">{c.university}</h3>
                <p className="truncate text-sm text-muted">
                  President: {c.president}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Start a chapter */}
      <section className="container-px pb-20">
        <div className="card overflow-hidden">
          <div className="grid gap-0 md:grid-cols-[1.4fr_1fr]">
            <div className="p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500 text-white">
                <Plus className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-brand-600">
                {cta.heading}
              </h2>
              <p className="prose-content mt-3">{cta.body}</p>
            </div>
            <div className="flex flex-col justify-center gap-4 bg-brand-900 p-8 text-white sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent-300">
                Contact central leadership
              </p>
              <a
                href={`tel:${cta.contact_phone.replace(/[^0-9+]/g, "")}`}
                className="flex items-center gap-3 text-brand-50 hover:text-white"
              >
                <Phone className="h-5 w-5 text-accent-300" />
                {cta.contact_phone}
              </a>
              <a
                href={`mailto:${cta.contact_email}`}
                className="flex items-center gap-3 break-all text-brand-50 hover:text-white"
              >
                <Mail className="h-5 w-5 text-accent-300" />
                {cta.contact_email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
