import { pick, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { services } from "@/content/services";
import { profile } from "@/content/profile";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

const accentClasses: Record<string, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
  accent: "text-accent",
};

export function Services({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <Section id="services" kicker={t.sections.servicesKicker} title={t.sections.servicesTitle}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.05}>
            <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/5">
              <span className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 ${accentClasses[s.accent]}`}>
                <Icon name={s.icon as IconName} className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg font-semibold">{pick(s.title, locale)}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{pick(s.description, locale)}</p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="font-mono text-sm font-semibold text-fg">{pick(s.price, locale)}</span>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition group-hover:gap-2"
                >
                  {t.services.cta} <Icon name="ArrowRight" className="h-4 w-4" />
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
