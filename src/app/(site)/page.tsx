import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  HandHeart,
  Flag,
  Compass,
  Quote,
} from "lucide-react";
import {
  getArticles,
  getBackgrounds,
  getEvents,
  getFigures,
  getHome,
} from "@/lib/content";
import { SectionHeading, Stat } from "@/components/ui";
import { formatDate } from "@/lib/utils";

// Tiny inline preview shown instantly while the hero photo loads, so the
// hero never flashes blank (improves perceived load time / LCP).
const HERO_BLUR =
  "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADQAwCdASoUAAsAPu1iqU2ppaQiMAgBMB2JYgCsACPtuOUUOULxEAAA/tqLos+fRVPfVUhIevizSW7RCzFnoHK0ZRFAMQex8A5BNVivFrxQkiDdCqSpxDZQtIWkG0avEzBJEgAA";

export default async function HomePage() {
  const [home, figures, events, articles, bg] = await Promise.all([
    getHome(),
    getFigures(),
    getEvents(),
    getArticles(),
    getBackgrounds(),
  ]);

  const upcoming = events.filter((e) => e.type === "upcoming").slice(0, 4);
  const latest = articles.slice(0, 3);

  const domains = [
    {
      icon: HandHeart,
      title: "Volunteerism",
      body: "Serve your campus and community through drives, camps and study circles.",
      tile: "from-brand-500 to-brand-700",
    },
    {
      icon: Flag,
      title: "Patriotism",
      body: "Work for a better Pakistan, rooted in empathy, innovation and excellence.",
      tile: "from-accent-400 to-accent-600",
    },
    {
      icon: Compass,
      title: "Leadership",
      body: "Grow from Volunteer to Executive Member on a path of character and skill.",
      tile: "from-brand-400 to-brand-600",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-accent-50">
        {/* Full-bleed hero photo (CMS override, else the venue photo), softened by a light wash so text stays readable. */}
        <Image
          src={home.hero_image || "/venue/auditorium.webp"}
          alt=""
          aria-hidden
          fill
          priority
          placeholder="blur"
          blurDataURL={HERO_BLUR}
          sizes="100vw"
          className="pointer-events-none absolute inset-0 object-cover object-center"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/80 via-white/58 to-brand-50/55"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots opacity-70" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent-200/40 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl"
        />
        <div className="container-px relative z-10 grid items-center gap-8 py-14 sm:gap-12 sm:py-24 lg:grid-cols-2">
          <div className="animate-rise">
            <p className="section-eyebrow">{home.hero_subtitle}</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-brand-700 sm:text-5xl">
              <span className="text-gradient">{home.hero_title}</span>
            </h1>
            <div className="accent-rule" />
            <p className="prose-content mt-6 max-w-xl text-lg">{home.hero_body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href={home.primary_cta_href}
                className="btn-accent justify-center text-base sm:w-auto"
              >
                {home.primary_cta_label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={home.secondary_cta_href}
                className="btn-outline justify-center text-base sm:w-auto"
              >
                {home.secondary_cta_label}
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-1.5">
                <HandHeart className="h-4 w-4 text-brand-500" /> Volunteerism
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Flag className="h-4 w-4 text-accent-500" /> Patriotism
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Compass className="h-4 w-4 text-brand-500" /> Leadership
              </span>
            </div>
          </div>

          <div className="relative mx-auto flex aspect-square w-full max-w-[300px] items-center justify-center sm:max-w-lg">
            <div
              aria-hidden
              className="animate-spin-slow absolute inset-8 rounded-full border border-dashed border-brand-300/40"
            />
            <Image
              src="/brand/logo-icon.png"
              alt="Youth Insight"
              width={420}
              height={420}
              loading="eager"
              className="animate-spin-slow relative w-full max-w-sm object-contain drop-shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Three domains */}
      <section className="container-px -mt-10 py-12 sm:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {domains.map((d) => (
            <div key={d.title} className="card card-hover group p-6">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${d.tile} text-white shadow-[var(--shadow-brand)] transition-transform duration-300 group-hover:-rotate-6`}
              >
                <d.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-ink">{d.title}</h3>
              <p className="prose-content mt-2 text-sm">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our figures */}
      <section className="bg-brand-50/60 py-12 sm:py-16">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our Figures"
            title="A growing movement of students"
            center
          />
          <div className="mt-10 flex flex-wrap justify-center gap-5">
            {figures.map((f) => (
              <div
                key={f.id}
                className="w-[calc(50%-0.625rem)] sm:w-44 lg:w-48"
              >
                <Stat value={f.value} label={f.label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* President message */}
      <section className="container-px py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="Leadership" title="Message from the President" />
            <div className="mt-6 card flex items-center gap-4 p-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 text-xl font-bold text-white">
                {home.president_name
                  .split(" ")
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div>
                <p className="font-semibold text-ink">{home.president_name}</p>
                <p className="text-sm text-muted">{home.president_title}</p>
              </div>
            </div>
          </div>
          <div>
            <Quote className="h-9 w-9 fill-accent-200 text-accent-400" aria-hidden />
            <div className="mt-4 space-y-4 border-l-2 border-accent-200 pl-5">
              {home.president_message.map((para, i) => (
                <p key={i} className="prose-content text-base">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Coming up */}
      {upcoming.length > 0 && (
        <section className="relative isolate overflow-hidden bg-brand-900 py-12 sm:py-16 text-white">
          {bg.home_events && (
            <Image
              src={bg.home_events}
              alt=""
              fill
              sizes="100vw"
              className="-z-20 object-cover"
            />
          )}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-950/92 via-brand-900/88 to-brand-900/82"
          />
          <div className="container-px">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="section-eyebrow">Coming up</p>
                <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                  Upcoming events
                </h2>
                <div className="accent-rule" />
              </div>
              <Link
                href="/events"
                className="inline-flex items-center gap-1 text-sm font-semibold text-accent-300 hover:text-accent-200"
              >
                See all events <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {upcoming.map((e) => (
                <div
                  key={e.id}
                  className="rounded-2xl border border-brand-700 bg-brand-800/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent-400/60 hover:bg-brand-800"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500/15 text-accent-300">
                    <CalendarDays className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-semibold">{e.title}</h3>
                  {e.description && (
                    <p className="mt-1.5 text-sm text-brand-100">{e.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest news */}
      {latest.length > 0 && (
        <section className="container-px py-12 sm:py-16">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="News & Articles" title="From our community" />
            <Link
              href="/news"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Read all articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latest.map((a) => (
              <Link
                key={a.id}
                href={`/news/${a.slug}`}
                className="card card-hover group flex flex-col overflow-hidden"
              >
                <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-brand-500 to-brand-700 p-6">
                  <div aria-hidden className="absolute inset-0 bg-dots opacity-20" />
                  <Image
                    src="/brand/logo-icon.png"
                    alt=""
                    width={72}
                    height={72}
                    className="relative h-16 w-16 object-contain opacity-90 transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-medium text-accent-600">
                    {formatDate(a.published_date)} · {a.author}
                  </p>
                  <h3 className="mt-2 font-bold text-ink group-hover:text-brand-600">
                    {a.title}
                  </h3>
                  <p className="prose-content mt-2 line-clamp-3 text-sm">
                    {a.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Join CTA */}
      <section className="container-px pb-20">
        <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 to-brand-500 px-8 py-14 text-center text-white sm:px-16">
          {bg.home_cta && (
            <Image
              src={bg.home_cta}
              alt=""
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="-z-20 object-cover"
            />
          )}
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-700/92 via-brand-600/88 to-brand-500/82"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent-400/30 blur-2xl"
          />
          <h2 className="relative text-2xl font-bold sm:text-3xl">
            Ready to grow as a leader?
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-brand-50">
            Join a supportive community of students building knowledge, character
            and skills - and shaping Pakistan&apos;s future together.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/join" className="btn-accent text-base">
              Join Youth Insight <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="btn text-base border border-white/60 text-white hover:bg-white/10"
            >
              Learn more about us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
