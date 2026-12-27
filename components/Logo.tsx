import Link from "next/link";
import type { Locale } from "@/lib/types";
import { localePath } from "@/lib/i18n";

export default function Logo({ locale }: { locale: Locale }) {
  return (
    <Link href={localePath(locale)} className="flex items-center gap-2.5" aria-label="Ekomko">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest-900 text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M5 19c0-8 5-13 14-14 0 9-5 14-14 14Z" strokeLinejoin="round" />
          <path d="M5 19c3-4 6-7 10-9" strokeLinecap="round" />
        </svg>
      </span>
      <span className="text-lg font-semibold tracking-tight text-forest-900">
        ekomko<span className="text-forest-600">.com</span>
      </span>
    </Link>
  );
}
