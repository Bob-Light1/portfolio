"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ current }: { current: Locale }) {
  const pathname = usePathname();

  function swap(locale: Locale): string {
    if (!pathname) return `/${locale}`;
    const segments = pathname.split("/");
    segments[1] = locale; // replace the locale segment
    return segments.join("/") || `/${locale}`;
  }

  return (
    <div className="inline-flex items-center rounded-lg border border-border p-0.5 text-xs font-semibold uppercase">
      {locales.map((l) => (
        <Link
          key={l}
          href={swap(l)}
          aria-current={l === current ? "true" : undefined}
          className={`rounded-md px-2 py-1 transition ${
            l === current ? "bg-primary text-white" : "text-fg-muted hover:text-fg"
          }`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
