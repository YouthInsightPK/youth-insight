import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getArticles } from "@/lib/content";
import { PageHeader } from "@/components/ui";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "News & Articles",
  description: "Stories, reflections and updates from the Youth Insight community.",
};

export default async function NewsPage() {
  const articles = await getArticles();
  const [featured, ...rest] = articles;

  return (
    <>
      <PageHeader
        eyebrow="News & Articles"
        title="Stories from our community"
        description="Reflections on faith, campus life and leadership - plus the latest from across our chapters."
      />

      <section className="container-px py-12 sm:py-16">
        {featured && (
          <Link
            href={`/news/${featured.slug}`}
            className="card group mb-12 grid overflow-hidden transition hover:shadow-lg md:grid-cols-2"
          >
            <div className="flex min-h-56 items-center justify-center bg-gradient-to-br from-brand-500 to-brand-700 p-10">
              <Image
                src="/brand/logo-icon.png"
                alt=""
                width={120}
                height={120}
                className="h-28 w-28 object-contain opacity-90"
              />
            </div>
            <div className="flex flex-col justify-center p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
                Featured · {formatDate(featured.published_date)}
              </p>
              <h2 className="mt-3 text-2xl font-bold text-ink group-hover:text-brand-600">
                {featured.title}
              </h2>
              <p className="prose-content mt-3">{featured.excerpt}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                Read article <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => (
            <Link
              key={a.id}
              href={`/news/${a.slug}`}
              className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="flex h-40 items-center justify-center bg-gradient-to-br from-brand-400 to-brand-600 p-6">
                <Image
                  src="/brand/logo-icon.png"
                  alt=""
                  width={64}
                  height={64}
                  className="h-14 w-14 object-contain opacity-90"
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
    </>
  );
}
