import Link from "next/link";
import "./globals.css";

export default function NotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-white font-sans text-gray-800">
        <div className="px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-forest-700">404</p>
          <h1 className="mt-2 text-2xl font-semibold text-forest-900">Page not found · Страницата не е намерена</h1>
          <div className="mt-6 flex justify-center gap-3">
            <Link href="/" className="rounded-lg bg-forest-900 px-4 py-2 text-sm font-semibold text-white">
              Home (EN)
            </Link>
            <Link href="/bg" className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-forest-900">
              Начало (BG)
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
