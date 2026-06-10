import { pick, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { profile } from "@/content/profile";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function About({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <Section id="about" kicker={t.sections.aboutKicker} title={t.sections.aboutTitle} soft>
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <Reveal>
          <p className="text-lg leading-relaxed text-fg-muted">{pick(profile.about, locale)}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            {profile.stats.map((s) => (
              <div
                key={s.value}
                className="rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:border-primary"
              >
                <div className="font-display text-3xl font-bold gradient-text">{s.value}</div>
                <div className="mt-1 text-sm text-fg-muted">{pick(s.label, locale)}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
