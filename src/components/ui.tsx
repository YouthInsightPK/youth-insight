import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center,
  as: As = "h2",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const titleSize =
    As === "h1"
      ? "text-3xl sm:text-4xl lg:text-5xl"
      : "text-2xl sm:text-3xl";
  return (
    <div className={cn(center && "text-center", className)}>
      {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
      <As className={cn("section-title mt-2", titleSize)}>{title}</As>
      <div className={cn("accent-rule", center && "mx-auto")} />
      {description && (
        <p className="prose-content mt-4 max-w-2xl text-base">{description}</p>
      )}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  /** Optional background photo; renders a dark band with white text. */
  image?: string;
}) {
  if (image) {
    return (
      <section className="relative isolate overflow-hidden border-b border-brand-800">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-950/90 via-brand-900/82 to-brand-900/70"
        />
        <div className="container-px relative py-16 sm:py-24">
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent-300">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-accent-400" />
          {description && (
            <p className="mt-5 max-w-2xl text-base text-brand-50 sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden border-b border-brand-100 bg-gradient-to-br from-brand-50 via-white to-accent-50">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-dots opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-200/40 blur-3xl"
      />
      <div className="container-px relative py-14 sm:py-20">
        {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
        <h1 className="section-title mt-2 text-3xl font-bold sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <div className="accent-rule" />
        {description && (
          <p className="prose-content mt-5 max-w-2xl text-base sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="card card-hover flex h-full w-full flex-col items-center justify-center px-6 py-10 text-center">
      <span className="text-gradient font-display text-4xl font-extrabold sm:text-5xl">
        {value}
      </span>
      <span className="mt-2 text-sm font-medium text-muted">{label}</span>
    </div>
  );
}

export function Badge({
  children,
  color = "brand",
}: {
  children: ReactNode;
  color?: "brand" | "accent" | "green" | "amber" | "red" | "slate";
}) {
  const map: Record<string, string> = {
    brand: "bg-brand-50 text-brand-700",
    accent: "bg-accent-50 text-accent-700",
    green: "bg-emerald-50 text-emerald-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
    slate: "bg-slate-100 text-slate-700",
  };
  return <span className={cn("badge", map[color])}>{children}</span>;
}

export function EmptyState({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-12 sm:py-16 text-center">
      <p className="text-lg font-semibold text-ink">{title}</p>
      {description && (
        <p className="prose-content mt-2 max-w-md">{description}</p>
      )}
    </div>
  );
}
