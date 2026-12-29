import type { Metadata } from "next";
import Link from "next/link";
import { getFaqs } from "@/lib/content";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Frequently asked questions about Youth Insight.",
};

export default async function FaqsPage() {
  const faqs = await getFaqs();

  return (
    <>
      <PageHeader
        eyebrow="FAQs"
        title="Questions, answered"
        description="Everything you need to know about Youth Insight and how to get involved."
      />

      <section className="container-px py-12 sm:py-16">
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((f) => (
            <details
              key={f.id}
              className="card group p-6 [&_svg]:open:rotate-45"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <span className="font-semibold text-ink">{f.question}</span>
                <svg
                  className="h-5 w-5 shrink-0 text-brand-500 transition-transform"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="prose-content mt-3 text-sm">{f.answer}</p>
            </details>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl text-center">
          <p className="prose-content">
            Still have questions?{" "}
            <Link href="/contact" className="font-semibold text-brand-600 underline">
              Contact us
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
