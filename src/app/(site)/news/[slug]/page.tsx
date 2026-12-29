import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getArticleBySlug, getArticles } from "@/lib/content";
import { formatDate, initials, parseBody } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found" };
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || article.status !== "published") notFound();

  const blocks = parseBody(article.body);
  const all = await getArticles();
  const related = all.filter((a) => a.slug !== slug).slice(0, 2);

  return (
    <article className="pb-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-brand-600 to-brand-800 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl"
        />
        <div className="container-px relative py-14 sm:py-20">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-100 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> All articles
          </Link>
          <h1 className="mt-6 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-sm font-bold">
              {initials(article.author)}
            </div>
            <div className="text-sm">
              <p className="font-semibold">{article.author}</p>
              <p className="text-brand-200">{formatDate(article.published_date)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="container-px">
        <div className="mx-auto max-w-3xl py-12">
          <p className="prose-content border-l-4 border-accent-400 pl-4 text-lg italic text-slate-600">
            {article.excerpt}
          </p>
          <div className="mt-8 space-y-5">
            {blocks.map((b, i) => {
              if (b.type === "heading") {
                return (
                  <h2
                    key={i}
                    className="pt-4 text-xl font-bold text-brand-600 sm:text-2xl"
                  >
                    {b.text}
                  </h2>
                );
              }
              if (b.type === "list") {
                return (
                  <ul key={i} className="space-y-2">
                    {b.items.map((it, j) => {
                      const [head, ...rest] = it.split(":");
                      const hasLabel = rest.length > 0 && head.length < 40;
                      return (
                        <li key={j} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                          <span className="prose-content">
                            {hasLabel ? (
                              <>
                                <strong className="text-ink">{head}:</strong>
                                {rest.join(":")}
                              </>
                            ) : (
                              it
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                );
              }
              return (
                <p key={i} className="prose-content text-[15px] leading-7">
                  {b.text}
                </p>
              );
            })}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="border-t border-brand-100 bg-brand-50/50 py-14">
          <div className="container-px">
            <h2 className="text-xl font-bold text-brand-600">More articles</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((a) => (
                <Link
                  key={a.id}
                  href={`/news/${a.slug}`}
                  className="card group flex gap-4 p-5 transition hover:shadow-md"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700">
                    <Image
                      src="/brand/logo-icon.png"
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 object-contain opacity-90"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-accent-600">
                      {formatDate(a.published_date)}
                    </p>
                    <h3 className="mt-1 font-bold text-ink group-hover:text-brand-600">
                      {a.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
