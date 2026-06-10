import { pick, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { collaborations } from "@/content/collaborations";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

export function Collaborations({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <Section id="collaborations" kicker={t.sections.collaborationsKicker} title={t.sections.collaborationsTitle} soft>
      <div className="grid gap-6 sm:grid-cols-2">
        {collaborations.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.05}>
            <div className="flex h-full gap-4 rounded-2xl border border-border bg-surface p-6">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-primary">
                <Icon name={c.icon as IconName} className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm font-medium text-fg">{pick(c.role, locale)}</p>
                <p className="mt-1.5 text-sm text-fg-muted">{pick(c.result, locale)}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
