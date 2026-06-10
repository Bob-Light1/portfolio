import { pick, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { testimonials } from "@/content/testimonials";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Testimonials({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <Section id="testimonials" kicker={t.sections.testimonialsKicker} title={t.sections.testimonialsTitle} soft>
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.07}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <Icon name="Quote" className="h-7 w-7 text-primary/40" />
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-fg">
                “{pick(item.quote, locale)}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-tertiary text-sm font-semibold text-white">
                  {item.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold">{item.author}</span>
                  <span className="block text-xs text-fg-muted">{pick(item.role, locale)}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
