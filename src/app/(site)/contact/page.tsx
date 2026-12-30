import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/SocialIcons";
import { getBackgrounds, getContact, getFaqIntro, getSettings } from "@/lib/content";
import { PageHeader } from "@/components/ui";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Youth Insight.",
};

export default async function ContactPage() {
  const [contact, faq, settings, bg] = await Promise.all([
    getContact(),
    getFaqIntro(),
    getSettings(),
    getBackgrounds(),
  ]);

  const socials = [
    contact.instagram && {
      icon: InstagramIcon,
      label: "Instagram",
      href: `https://instagram.com/${contact.instagram}`,
      handle: `@${contact.instagram}`,
    },
    contact.facebook && {
      icon: FacebookIcon,
      label: "Facebook",
      href: `https://facebook.com/${contact.facebook}`,
      handle: contact.facebook,
    },
    contact.linkedin && {
      icon: LinkedinIcon,
      label: "LinkedIn",
      href: `https://linkedin.com/company/${contact.linkedin}`,
      handle: contact.linkedin,
    },
  ].filter(Boolean) as {
    icon: typeof InstagramIcon;
    label: string;
    href: string;
    handle: string;
  }[];

  return (
    <>
      <PageHeader
        image={bg.contact}
        eyebrow="FAQs & Contact"
        title="Get in touch"
        description="Questions about joining, chapters or events? Reach out - we'd love to hear from you."
      />

      <section className="container-px py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          {/* Info */}
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-bold text-brand-600">Contact details</h3>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
                  <span className="prose-content">{settings.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
                  <a href={`mailto:${contact.email}`} className="text-brand-600 hover:underline">
                    {contact.email}
                  </a>
                </li>
                {contact.phones.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
                    <a
                      href={`tel:${p.replace(/\s+/g, "")}`}
                      className="prose-content hover:text-brand-600"
                    >
                      {p}
                    </a>
                  </li>
                ))}
              </ul>

              {socials.length > 0 && (
                <div className="mt-6 border-t border-brand-100 pt-5">
                  <p className="mb-3 text-sm font-semibold text-ink">Follow us</p>
                  <div className="space-y-2">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm text-ink hover:bg-brand-50"
                      >
                        <s.icon className="h-5 w-5 text-brand-500" />
                        <span className="font-medium">{s.label}</span>
                        <span className="text-muted">{s.handle}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick FAQ */}
            <div className="card p-6">
              <h3 className="text-lg font-bold text-brand-600">Quick answers</h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-semibold text-ink">What is Youth Insight?</dt>
                  <dd className="prose-content mt-1">{faq.what_is}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">What will I gain?</dt>
                  <dd className="prose-content mt-1">{faq.what_gain}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Who can join, and how?</dt>
                  <dd className="prose-content mt-1">
                    {faq.who_how}{" "}
                    <Link href="/join" className="font-semibold text-brand-600 underline">
                      Join Us
                    </Link>
                    .
                  </dd>
                </div>
              </dl>
              <Link href="/faqs" className="btn-outline mt-5">
                See all FAQs
              </Link>
            </div>
          </div>

          {/* Form */}
          <ContactForm />
        </div>
      </section>
    </>
  );
}
