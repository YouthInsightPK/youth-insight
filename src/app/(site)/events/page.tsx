import type { Metadata } from "next";
import Image from "next/image";
import { CalendarDays, Clock, ImageIcon } from "lucide-react";
import { getBackgrounds, getEvents, getGallery } from "@/lib/content";
import { PageHeader, SectionHeading, EmptyState } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Events & Gallery",
  description: "Upcoming and recent Youth Insight events, plus moments from our gallery.",
};

export default async function EventsPage() {
  const [events, gallery, bg] = await Promise.all([
    getEvents(),
    getGallery(),
    getBackgrounds(),
  ]);
  const upcoming = events.filter((e) => e.type === "upcoming");
  const recent = events.filter((e) => e.type === "recent");

  return (
    <>
      <PageHeader
        image={bg.events}
        eyebrow="Events & Gallery"
        title="What's happening at Youth Insight"
        description="From Ramadan drives to talent expos - here's what's coming up and what we've recently held."
      />

      {/* Upcoming */}
      <section className="container-px py-12 sm:py-16">
        <SectionHeading eyebrow="Upcoming Events" title="Mark your calendar" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {upcoming.map((e) => (
            <div key={e.id} className="card flex flex-col p-6">
              {e.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={e.image_url}
                  alt={e.title}
                  className="mb-3 h-32 w-full rounded-lg object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                  <CalendarDays className="h-6 w-6" />
                </div>
              )}
              <h3 className="mt-1 font-bold text-ink">{e.title}</h3>
              {e.event_date && (
                <p className="mt-1 text-xs font-medium text-accent-600">
                  {formatDate(e.event_date)}
                </p>
              )}
              {e.description && (
                <p className="prose-content mt-2 text-sm">{e.description}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Recent */}
      <section className="bg-brand-50/60 py-12 sm:py-16">
        <div className="container-px">
          <SectionHeading eyebrow="Recent Events" title="Looking back" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((e) => (
              <div key={e.id} className="card flex items-start gap-4 p-6">
                {e.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={e.image_url}
                    alt={e.title}
                    className="h-12 w-12 shrink-0 rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white">
                    <Clock className="h-6 w-6" />
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-ink">{e.title}</h3>
                  {e.description && (
                    <p className="prose-content mt-1 text-sm">{e.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-px py-12 sm:py-16">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments from our journey"
          description="Camps, orientations, seminars, stalls and community visits."
        />
        {gallery.some((g) => g.image_url) ? (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {gallery
              .filter((g) => g.image_url)
              .map((g) => (
                <figure
                  key={g.id}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-brand-50"
                >
                  <Image
                    src={g.image_url}
                    alt={g.caption}
                    fill
                    className="object-cover transition group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  {g.caption && (
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100">
                      {g.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
          </div>
        ) : (
          <div className="mt-10">
            <EmptyState
              title="Gallery coming soon"
              description="Photos from our camps, orientations, seminars, stalls and community visits will appear here. (Admins can upload images with captions - with permission for photos of children.)"
            />
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {gallery.map((g) => (
                <div
                  key={g.id}
                  className="flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-brand-200 bg-brand-50/50 p-4 text-center"
                >
                  <ImageIcon className="h-7 w-7 text-brand-300" />
                  <span className="text-xs text-muted">{g.caption}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
