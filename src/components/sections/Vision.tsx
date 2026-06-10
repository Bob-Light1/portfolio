import { pick, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { personalVision, creationVisions } from "@/content/vision";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

export function Vision({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <Section id="vision" kicker={t.sections.visionKicker} title={t.sections.visionTitle}>
      <div className="grid gap-6 lg:grid-cols-3">
        {creationVisions.map((v, i) => (
          <Reveal key={v.id} delay={i * 0.07}>
            <div className="relative h-full overflow-hidden rounded-2xl border border-border bg-surface p-7">
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-primary to-tertiary opacity-10 blur-2xl" />
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-tertiary text-white">
                <Icon name={v.icon as IconName} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{pick(v.title, locale)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{pick(v.description, locale)}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <div className="mt-8 grid gap-3 rounded-2xl border border-border bg-bg-soft p-6 sm:grid-cols-3">
          {personalVision.map((v) => (
            <div key={v.text.fr} className="flex items-start gap-3">
              <Icon name={v.icon as IconName} className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
              <p className="text-sm text-fg-muted">{pick(v.text, locale)}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
