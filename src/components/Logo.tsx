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
      <span className="flex items-center gap-2.5">
        <Image
          src="/brand/logo-icon.png"
          alt=""
          width={40}
          height={40}
          className="h-9 w-9 object-contain"
          priority
        />
        <span className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-tight text-brand-700">
            YOUTH
          </span>
          <span className="text-lg font-extrabold tracking-tight text-brand-500">
            INSIGHT
          </span>
        </span>
      </span>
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
