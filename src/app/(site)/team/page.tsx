import type { Metadata } from "next";
import { Award, Building2 } from "lucide-react";
import {
  getAdvisors,
  getBackgrounds,
  getDepartments,
  getOfficeBearers,
} from "@/lib/content";
import { PageHeader, SectionHeading } from "@/components/ui";
import { initials } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Office bearers, departments and the Board of Advisors behind Youth Insight.",
};

export default async function TeamPage() {
  const [bearers, departments, advisors, bg] = await Promise.all([
    getOfficeBearers(),
    getDepartments(),
    getAdvisors(),
    getBackgrounds(),
  ]);

  return (
    <>
      <PageHeader
        image={bg.team}
        eyebrow="Our Team"
        title="The people behind Youth Insight"
        description="Our society works at city level - President, General Secretary, central departments, City Cabinet and Presidents' Council - with chapters across universities."
      />

      {/* Office bearers */}
      <section className="container-px py-12 sm:py-16">
        <SectionHeading eyebrow="Office Bearers" title="Central leadership" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bearers.map((b) => (
            <div key={b.id} className="card p-6 text-center">
              {b.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={b.photo_url}
                  alt={b.name}
                  className="mx-auto h-20 w-20 rounded-full object-cover ring-2 ring-brand-100"
                />
              ) : (
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-600 text-2xl font-bold text-white">
                  {initials(b.name)}
                </div>
              )}
              <h3 className="mt-4 font-bold text-ink">{b.name}</h3>
              <p className="mt-1 text-sm font-medium text-accent-600">{b.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Departments */}
      <section className="bg-brand-50/60 py-12 sm:py-16">
        <div className="container-px">
          <SectionHeading eyebrow="Departments" title="How we are organised" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {departments.map((d) => (
              <div key={d.id} className="card p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white">
                    <Building2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{d.name}</h3>
                    <p className="text-sm font-medium text-accent-600">
                      Head: {d.head}
                    </p>
                  </div>
                </div>
                <p className="prose-content mt-4 text-sm">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of advisors */}
      <section className="container-px py-12 sm:py-16">
        <div className="flex items-center gap-2">
          <Award className="h-6 w-6 text-accent-500" />
          <SectionHeading eyebrow="Board of Advisors" title="Guided by experience" />
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {advisors.map((a) => (
            <div key={a.id} className="card p-6">
              {a.photo_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={a.photo_url}
                  alt={a.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-accent-100"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                  <Award className="h-6 w-6" />
                </div>
              )}
              <h3 className="mt-4 font-bold text-ink">{a.name}</h3>
              <p className="mt-1 text-sm text-muted">{a.designation}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
