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

const companyDetails = {
  bg: {
    heading: "Собственик и оператор на ekomko.com",
    rows: [
      ["Име на дружеството", "Биоевибул ЕООД"],
      ["ЕИК", "130862417"],
      ["ДДС номер", "BG130862417"],
      ["Седалище и адрес на управление", "ул. Бързарица № 4а, София 1618, България"],
    ],
    emailLabel: "Имейл за контакт",
  },
  en: {
    heading: "Owner and operator of ekomko.com",
    rows: [
      ["Company name", "Bioevibul EOOD"],
      ["Company Registration No. (UIC)", "130862417"],
      ["VAT ID", "BG130862417"],
      ["Registered address", "4a Barzaritsa Str., 1618 Sofia, Bulgaria"],
    ],
    emailLabel: "Contact email",
  },
} as const;

/** Company details of the owner, operator and data controller of ekomko.com. */
export function CompanyDetails({ locale, heading }: { locale: Locale; heading?: string }) {
  const d = companyDetails[locale];
  const row = "flex flex-col gap-0.5 py-2.5 sm:flex-row sm:gap-4";
  const label = "text-sm font-semibold text-forest-900 sm:w-64 sm:shrink-0";
  const value = "text-sm text-gray-700";
  return (
    <div className="rounded-2xl border border-line bg-mist p-5 sm:p-6">
      <p className="text-base font-semibold text-forest-900">{heading ?? d.heading}</p>
      <dl className="mt-2 divide-y divide-line">
        {d.rows.map(([k, v]) => (
          <div key={k} className={row}>
            <dt className={label}>{k}</dt>
            <dd className={value}>{v}</dd>
          </div>
        ))}
        <div className={row}>
          <dt className={label}>{d.emailLabel}</dt>
          <dd className={value}>
            <ContactEmail />
          </dd>
        </div>
      </dl>
    </div>
  );
}
