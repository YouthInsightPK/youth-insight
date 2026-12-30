import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Users } from "lucide-react";
import { getBackgrounds, getJoin } from "@/lib/content";
import { PageHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Join Us",
  description: "Your path into Youth Insight - from Volunteer to Executive Member.",
};

export default async function JoinPage() {
  const [join, bg] = await Promise.all([getJoin(), getBackgrounds()]);

  return (
    <>
      <PageHeader
        image={bg.join}
        eyebrow="Join Us"
        title={join.intro}
        description="Start as a volunteer, grow through our study circles, and progress on a path that balances spiritual development with modern skills."
      />

      <section className="container-px py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          {/* Steps */}
          <div>
            <h2 className="text-xl font-bold text-brand-600">How it works</h2>
            <ol className="mt-6 space-y-6">
              {join.steps.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 font-bold text-white">
                      {i + 1}
                    </span>
                    {i < join.steps.length - 1 && (
                      <span className="mt-1 h-full w-px flex-1 bg-brand-200" />
                    )}
                  </div>
                  <p className="prose-content pb-2 pt-2 text-base">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Who can join + CTA */}
          <div className="space-y-6">
            <div className="card p-6">
              <div className="flex items-center gap-2 text-brand-600">
                <Users className="h-5 w-5" />
                <h3 className="font-bold">Who can join</h3>
              </div>
              <p className="prose-content mt-3 text-sm">{join.who_can_join}</p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 p-6 text-white">
              <h3 className="text-lg font-bold">Ready to begin?</h3>
              <p className="mt-2 text-sm text-brand-50">
                Create your account as a Volunteer or Member and complete your
                registration in minutes.
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {["Free to join", "Registration code confirmation", "Your own member portal"].map(
                  (t) => (
                    <li key={t} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-accent-300" /> {t}
                    </li>
                  ),
                )}
              </ul>
              <Link href="/signup" className="btn-accent mt-6 w-full">
                Sign up now <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-3 text-center text-xs text-brand-100">
                Already a member?{" "}
                <Link href="/login" className="font-semibold text-white underline">
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
