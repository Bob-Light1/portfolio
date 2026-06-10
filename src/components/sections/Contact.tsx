import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { profile } from "@/content/profile";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "./ContactForm";

export function Contact({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <Section id="contact" kicker={t.sections.contactKicker} title={t.sections.contactTitle}>
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal>
          <div className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-surface to-tertiary/10 p-7">
            <div>
              <p className="text-lg text-fg-muted">{t.contact.orWhatsapp}</p>
              <div className="mt-6 space-y-3">
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition hover:border-whatsapp"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-whatsapp/15 text-whatsapp">
                    <Icon name="Phone" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{t.contact.whatsapp}</span>
                    <span className="block text-sm text-fg-muted">{profile.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 transition hover:border-primary"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <Icon name="Mail" className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{t.contact.emailMe}</span>
                    <span className="block text-sm text-fg-muted">{profile.email}</span>
                  </span>
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-fg-muted">
              <Icon name="MapPin" className="h-5 w-5" /> {profile.location.fr}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm locale={locale} />
        </Reveal>
      </div>
    </Section>
  );
}
