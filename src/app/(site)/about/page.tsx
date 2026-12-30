import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Eye, Flag, History, Target } from "lucide-react";
import { getAbout, getBackgrounds, getFigures } from "@/lib/content";
import { PageHeader, SectionHeading, Stat } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Who we are, what we do, our history, vision, mission and objectives.",
};

export default async function AboutPage() {
  const [about, figures, bg] = await Promise.all([
    getAbout(),
    getFigures(),
    getBackgrounds(),
  ]);

  return (
    <>
      <PageHeader
        image={bg.about}
        eyebrow="About Us"
        title="Building young social leaders since 2012"
        description={about.who_we_are}
      />

      <section className="container-px py-12 sm:py-16">
        <div className="grid gap-8 md:grid-cols-3">
          <article className="card p-6">
            <h3 className="text-lg font-bold text-brand-600">Who we are</h3>
            <p className="prose-content mt-3 text-sm">{about.who_we_are}</p>
          </article>
          <article className="card p-6">
            <h3 className="text-lg font-bold text-brand-600">What we do</h3>
            <p className="prose-content mt-3 text-sm">{about.what_we_do}</p>
          </article>
          <article className="card p-6">
            <div className="flex items-center gap-2 text-brand-600">
              <History className="h-5 w-5" />
              <h3 className="text-lg font-bold">Our history</h3>
            </div>
            <p className="prose-content mt-3 text-sm">{about.our_history}</p>
          </article>
        </div>
      </section>

      {/* Vision */}
      <section className="bg-gradient-to-r from-brand-600 to-brand-500 py-12 sm:py-16 text-white">
        <div className="container-px text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Eye className="h-7 w-7" />
          </div>
          <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-accent-200">
            Our Vision
          </p>
          <p className="mx-auto mt-3 max-w-3xl text-2xl font-bold sm:text-3xl">
            {about.our_vision}
          </p>
        </div>
      </section>

      {/* Mission & Objectives */}
      <section className="container-px py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our Mission" title="Four commitments" />
            <p className="prose-content mt-4">{about.mission_intro}</p>
            <ul className="mt-6 space-y-4">
              {about.mission.map((m, i) => {
                const [head, ...rest] = m.split(":");
                const body = rest.join(":").trim();
                return (
                  <li key={i} className="flex gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="prose-content text-sm">
                      <strong className="text-ink">{head}:</strong> {body}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <Target className="h-6 w-6 text-brand-500" />
              <SectionHeading eyebrow="Our Objectives" title="Character + skills" />
            </div>
            <p className="prose-content mt-4">{about.objectives_intro}</p>
            <ul className="mt-6 space-y-3">
              {about.objectives.map((o, i) => {
                const [head, ...rest] = o.split(":");
                const body = rest.join(":").trim();
                return (
                  <li key={i} className="card flex gap-3 p-4">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                    <span className="prose-content text-sm">
                      <strong className="text-ink">{head}:</strong> {body}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Figures */}
      <section className="bg-brand-50/60 py-12 sm:py-16">
        <div className="container-px">
          <SectionHeading eyebrow="Our Figures" title="Our community in numbers" center />
          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {figures.map((f) => (
              <Stat key={f.id} value={f.value} label={f.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Why join + how organised */}
      <section className="container-px py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="card p-8">
            <h3 className="text-xl font-bold text-brand-600">Why join Youth Insight</h3>
            <p className="prose-content mt-3">{about.why_join}</p>
            <Link href="/join" className="btn-accent mt-6">
              Start your journey <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="card p-8">
            <div className="flex items-center gap-2 text-brand-600">
              <Flag className="h-5 w-5" />
              <h3 className="text-xl font-bold">How we are organised</h3>
            </div>
            <p className="prose-content mt-3">{about.how_organised}</p>
            <Link href="/team" className="btn-outline mt-6">
              Meet the team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
