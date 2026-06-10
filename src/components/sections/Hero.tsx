import { pick, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { profile } from "@/content/profile";
import { collaborations } from "@/content/collaborations";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="aurora absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--border)_50%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--border)_50%,transparent)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 sm:pt-40 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium text-fg-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-whatsapp opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-whatsapp" />
              </span>
              {t.hero.availability}
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-3 font-display text-xl font-semibold gradient-text sm:text-2xl">
              {pick(profile.title, locale)}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-xl text-lg text-fg-muted">{pick(profile.tagline, locale)}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href={`/${locale}#projects`} variant="primary">
                {t.hero.ctaProjects} <Icon name="ArrowRight" className="h-4 w-4" />
              </LinkButton>
              <LinkButton href={profile.whatsapp} variant="whatsapp" external>
                {t.hero.ctaContact}
              </LinkButton>
              <LinkButton href={profile.cvUrl} variant="secondary" external>
                <Icon name="Download" className="h-4 w-4" /> {t.hero.ctaCv}
              </LinkButton>
            </div>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-12">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-fg-muted">
                {t.hero.trust}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-fg-muted">
                {collaborations.map((c) => (
                  <span key={c.id}>{c.name}</span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-sm">
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary via-secondary to-tertiary opacity-30 blur-2xl" />
            <div className="glass relative flex h-full w-full flex-col justify-between rounded-[2rem] border border-border p-7">
              <div className="flex items-center justify-between">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-tertiary font-display text-2xl font-bold text-white">
                  {profile.initials}
                </span>
                <span className="font-mono text-xs text-fg-muted">{pick(profile.location, locale)}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {profile.stats.map((s) => (
                  <div key={s.value} className="rounded-xl border border-border bg-surface/50 p-3">
                    <div className="font-display text-2xl font-bold gradient-text">{s.value}</div>
                    <div className="text-xs text-fg-muted">{pick(s.label, locale)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
