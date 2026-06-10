import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { profile } from "@/content/profile";
import { Icon } from "@/components/ui/Icon";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const year = new Date().getFullYear();

  const navLinks = [
    { href: `/${locale}#about`, label: t.nav.about },
    { href: `/${locale}#services`, label: t.nav.services },
    { href: `/${locale}#projects`, label: t.nav.projects },
    { href: `/${locale}#contact`, label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-border bg-bg-soft">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2 font-display text-lg font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-tertiary text-sm text-white">
              {profile.initials}
            </span>
            {profile.name}
          </div>
          <p className="max-w-xs text-sm text-fg-muted">{t.footer.tagline}</p>
        </div>

        <div>
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide">{t.footer.nav}</h3>
          <ul className="space-y-2 text-sm text-fg-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-fg">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide">{t.footer.contact}</h3>
          <ul className="space-y-2 text-sm text-fg-muted">
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 transition hover:text-fg">
                <Icon name="Mail" className="h-4 w-4" /> {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition hover:text-fg">
                <Icon name="Phone" className="h-4 w-4" /> {profile.phoneDisplay}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <Icon name="MapPin" className="h-4 w-4" /> Yaoundé, Cameroun
            </li>
            <li className="flex items-center gap-3 pt-1">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition hover:text-fg">
                <Icon name="Github" className="h-5 w-5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition hover:text-fg">
                <Icon name="Linkedin" className="h-5 w-5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-fg-muted sm:flex-row sm:px-8">
          <p>© {year} {profile.name}. {t.footer.rights}</p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
