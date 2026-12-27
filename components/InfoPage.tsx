import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/types";
import Footer from "./Footer";
import Header from "./Header";

export interface InfoSection {
  /** Optional anchor id, e.g. "affiliate-disclosure". */
  id?: string;
  title: string;
  content: ReactNode;
}

interface Props {
  locale: Locale;
  eyebrow: string;
  title: string;
  intro: ReactNode;
  sections: InfoSection[];
}

export const infoParagraph = "leading-relaxed text-gray-700";
export const infoList = "list-disc space-y-2 pl-5 leading-relaxed text-gray-700 marker:text-forest-700";
export const infoLink = "font-medium text-forest-800 underline decoration-forest-100 underline-offset-2 hover:text-forest-900";

/** Shared layout for the informational and legal pages (About, Privacy, Terms). */
export default function InfoPage({ locale, eyebrow, title, intro, sections }: Props) {
  return (
    <>
      <Header locale={locale} />
      <main>
        <section className="border-b border-line bg-mist">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">{eyebrow}</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight text-forest-900 sm:text-4xl">{title}</h1>
            <div className="mt-4 max-w-3xl space-y-4 text-lg leading-relaxed text-gray-700">{intro}</div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
            <div className="space-y-10">
              {sections.map((section) => (
                <section key={section.title} id={section.id} className="scroll-mt-24">
                  <h2 className="text-xl font-semibold tracking-tight text-forest-900 sm:text-2xl">{section.title}</h2>
                  <div className="mt-3 space-y-3">{section.content}</div>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}

export function ContactEmail() {
  return (
    <a href="mailto:ekomko.project@gmail.com" className={infoLink}>
      ekomko.project@gmail.com
    </a>
  );
}

export function InternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={infoLink}>
      {children}
    </Link>
  );
}
