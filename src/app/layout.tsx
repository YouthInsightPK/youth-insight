import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Youth Insight — Shaping Lives with Divine Guidance",
    template: "%s · Youth Insight",
  },
  description:
    "Youth Insight is a non-profit students' organisation in Islamabad and Rawalpindi building a generation of young social leaders through volunteerism, patriotism and leadership.",
  icons: { icon: "/brand/logo-icon.png" },
  metadataBase: new URL("https://youthinsight.org"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
