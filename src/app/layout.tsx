import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Youth Insight - Shaping Lives with Divine Guidance",
    template: "%s · Youth Insight",
  },
  description:
    "Youth Insight is a non-profit students' organisation in Islamabad and Rawalpindi building a generation of young social leaders through volunteerism, patriotism and leadership.",
  metadataBase: new URL("https://www.youthinsightpk.org"),
  openGraph: {
    type: "website",
    siteName: "Youth Insight",
    title: "Youth Insight - Shaping Lives with Divine Guidance",
    description:
      "A non-profit students' organisation building a generation of young social leaders through volunteerism, patriotism and leadership.",
    url: "https://www.youthinsightpk.org",
    images: [{ url: "/brand/logo-stacked.png", width: 1200, height: 630, alt: "Youth Insight" }],
  },
  twitter: {
    card: "summary",
    title: "Youth Insight - Shaping Lives with Divine Guidance",
    description:
      "A non-profit students' organisation building a generation of young social leaders.",
    images: ["/brand/logo-stacked.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
