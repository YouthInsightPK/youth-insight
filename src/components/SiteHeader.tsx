"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, UserCircle2 } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/chapters", label: "Chapters" },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({
  orgName = "Youth Insight",
  isAuthed = false,
}: {
  orgName?: string;
  isAuthed?: boolean;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-white/80 shadow-[0_1px_0_rgb(16_63_75/0.02)] backdrop-blur-md">
      <div className="container-px flex h-16 items-center justify-between gap-4">
        <Logo orgName={orgName} />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.href)
                  ? "bg-brand-50 text-brand-700"
                  : "text-ink/70 hover:bg-brand-50/70 hover:text-brand-600",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {isAuthed ? (
            <Link href="/portal" className="btn-outline">
              <UserCircle2 className="h-4 w-4" /> My Portal
            </Link>
          ) : (
            <Link href="/login" className="btn-ghost">
              Login
            </Link>
          )}
          <Link href="/join" className="btn-accent">
            Join Youth Insight
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-brand-600 hover:bg-brand-50 lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-brand-100 bg-white lg:hidden">
          <nav className="container-px flex flex-col py-3">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className={cn(
                  "rounded-md px-3 py-2.5 text-sm font-medium",
                  isActive(item.href)
                    ? "bg-brand-50 text-brand-600"
                    : "text-ink/80 hover:bg-brand-50",
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 px-3">
              {isAuthed ? (
                <Link href="/portal" onClick={close} className="btn-outline flex-1">
                  My Portal
                </Link>
              ) : (
                <Link href="/login" onClick={close} className="btn-outline flex-1">
                  Login
                </Link>
              )}
              <Link href="/join" onClick={close} className="btn-accent flex-1">
                Join
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
