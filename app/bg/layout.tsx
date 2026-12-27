import type { Metadata } from "next";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import { getDictionary } from "@/lib/i18n";

const t = getDictionary("bg");

export const metadata: Metadata = {
  metadataBase: new URL("https://ekomko.com"),
  title: t.metaTitle,
  description: t.metaDescription,
  alternates: {
    canonical: "/bg",
    languages: { en: "/", bg: "/bg", "x-default": "/" },
  },
  openGraph: {
    title: t.metaTitle,
    description: t.metaDescription,
    url: "/bg",
    siteName: "Ekomko",
    locale: "bg_BG",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg">
      <body className="min-h-screen bg-white font-sans text-gray-800 antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
