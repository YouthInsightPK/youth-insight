import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * "Developed by MACZAC" credit, MACZAC being the development partner.
 * tone="dark" for dark backgrounds (public footer), tone="light" for light
 * backgrounds (member/admin portals).
 */
export function MaczacCredit({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs",
        tone === "dark" ? "text-brand-200" : "text-ink/50",
        className,
      )}
    >
      Developed by
      <a
        href="https://maczac.com"
        target="_blank"
        rel="noopener"
        className="inline-flex shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
      >
        <Image
          src="/brand/maczac-logo.png"
          alt="MACZAC"
          width={663}
          height={161}
          sizes="100px"
          className="h-5 w-auto sm:h-6"
        />
      </a>
    </p>
  );
}
