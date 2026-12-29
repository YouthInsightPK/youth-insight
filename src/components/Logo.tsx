import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "horizontal",
  className,
  href = "/",
  orgName = "Youth Insight",
}: {
  variant?: "horizontal" | "icon" | "stacked";
  className?: string;
  href?: string | null;
  orgName?: string;
}) {
  const content =
    variant === "icon" ? (
      <Image
        src="/brand/logo-icon.png"
        alt={orgName}
        width={44}
        height={44}
        className="h-10 w-10 object-contain"
        priority
      />
    ) : variant === "stacked" ? (
      <Image
        src="/brand/logo-stacked.png"
        alt={orgName}
        width={160}
        height={190}
        className="h-auto w-36 object-contain"
      />
    ) : (
      <Image
        src="/brand/logo-nav.png"
        alt={orgName}
        width={174}
        height={76}
        className="h-10 w-auto object-contain sm:h-11"
        priority
      />
    );

  if (href === null) {
    return <span className={cn("inline-flex", className)}>{content}</span>;
  }
  return (
    <Link href={href} className={cn("inline-flex items-center", className)}>
      {content}
    </Link>
  );
}
