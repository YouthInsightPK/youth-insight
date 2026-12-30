import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { InstagramIcon, FacebookIcon, LinkedinIcon } from "./SocialIcons";
import { Logo } from "./Logo";
import { MaczacCredit } from "./MaczacCredit";
import type { ContactContent, SiteSettings } from "@/lib/types";

export function SiteFooter({
  settings,
  contact,
}: {
  settings: SiteSettings;
  contact: ContactContent;
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-brand-100 bg-brand-900 text-brand-50">
      <div className="container-px grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo variant="horizontal" orgName={settings.org_name} className="[&_span]:text-white" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-100">
            {settings.footer_about}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-300">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/about", "About Us"],
              ["/team", "Our Team"],
              ["/chapters", "Chapters"],
              ["/events", "Events & Gallery"],
              ["/news", "News & Articles"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-brand-100 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-300">
            Get involved
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/join", "Join Us"],
              ["/resources", "Resources"],
              ["/faqs", "FAQs"],
              ["/contact", "Contact"],
              ["/login", "Member Login"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="text-brand-100 hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-300">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5 text-brand-100">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" />
              <span>{settings.address}</span>
            </li>
            <li className="flex items-start gap-2.5 text-brand-100">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" />
              <a href={`mailto:${contact.email}`} className="hover:text-white">
                {contact.email}
              </a>
            </li>
            {contact.phones.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-brand-100">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-300" />
                <a href={`tel:${p.replace(/\s+/g, "")}`} className="hover:text-white">
                  {p}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-3">
            {contact.instagram && (
              <a
                aria-label="Instagram"
                href={`https://instagram.com/${contact.instagram}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-brand-800 p-2 hover:bg-accent-500"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            )}
            {contact.facebook && (
              <a
                aria-label="Facebook"
                href={`https://facebook.com/${contact.facebook}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-brand-800 p-2 hover:bg-accent-500"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            )}
            {contact.linkedin && (
              <a
                aria-label="LinkedIn"
                href={`https://linkedin.com/company/${contact.linkedin}`}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-brand-800 p-2 hover:bg-accent-500"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-brand-800">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-5 text-xs text-brand-200 sm:flex-row">
          <p>
            © {year} {settings.org_name}. All rights reserved.
          </p>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <p>{settings.tagline}</p>
            <MaczacCredit tone="dark" />
          </div>
        </div>
      </div>
    </footer>
  );
}
