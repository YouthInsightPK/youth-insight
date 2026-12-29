import Image from "next/image";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 p-12 text-white lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-accent-400/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-brand-400/30 blur-3xl"
        />
        <Link href="/" className="relative flex items-center gap-3">
          <Image
            src="/brand/logo-icon.png"
            alt="Youth Insight"
            width={48}
            height={48}
            className="h-11 w-11 object-contain"
          />
          <span className="text-xl font-extrabold tracking-tight">
            Youth Insight
          </span>
        </Link>

        <div className="relative">
          <Image
            src="/brand/logo-icon.png"
            alt=""
            width={120}
            height={120}
            className="h-24 w-24 object-contain opacity-90"
          />
          <h2 className="mt-6 max-w-sm text-3xl font-bold leading-tight">
            Shaping Lives with Divine Guidance for Ultimate Success
          </h2>
          <p className="mt-4 max-w-sm text-brand-100">
            Join a community of students building knowledge, character and
            leadership — and shaping Pakistan&apos;s future together.
          </p>
        </div>

        <p className="relative text-sm text-brand-200">
          © {new Date().getFullYear()} Youth Insight · Islamabad &amp; Rawalpindi
        </p>
      </div>

      {/* Form area */}
      <div className="flex flex-col">
        <div className="border-b border-brand-100 p-4 lg:hidden">
          <Logo />
        </div>
        <div className="flex flex-1 items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-xl">{children}</div>
        </div>
      </div>
    </div>
  );
}
