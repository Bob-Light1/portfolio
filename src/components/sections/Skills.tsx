import { pick, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { skillGroups } from "@/content/skills";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon, type IconName } from "@/components/ui/Icon";

export function Skills({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <Section id="skills" kicker={t.sections.skillsKicker} title={t.sections.skillsTitle}>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.id} delay={i * 0.05}>
            <div className="h-full rounded-2xl border border-border bg-surface p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface-2 text-primary">
                  <Icon name={g.icon as IconName} className="h-5 w-5" />
                </span>
                <h3 className="font-display font-semibold">{pick(g.title, locale)}</h3>
              </div>
              <ul className="space-y-3">
                {g.items.map((item) => (
                  <li key={item.name}>
                    {typeof item.level === "number" ? (
                      <>
                        <div className="mb-1 flex justify-between text-sm">
                          <span>{item.name}</span>
                          <span className="font-mono text-xs text-fg-muted">{item.level}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                            style={{ width: `${item.level}%` }}
                          />
                        </div>
                      </>
                    ) : (
                      <span className="inline-block rounded-md bg-surface-2 px-2.5 py-1 text-sm text-fg-muted">
                        {item.name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
