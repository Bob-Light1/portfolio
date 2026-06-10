import Link from "next/link";
import { pick, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { projects } from "@/content/projects";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { VideoLightbox } from "@/components/ui/VideoLightbox";

export function Projects({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <Section id="projects" kicker={t.sections.projectsKicker} title={t.sections.projectsTitle} soft>
      <div className="grid gap-7 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/5">
              <div className="relative">
                <Link href={`/${locale}/projets/${p.slug}`} aria-label={p.name}>
                  <ProjectCover
                    name={p.name}
                    gradient={p.gradient}
                    coverImage={p.coverImage}
                    className="aspect-[16/9] w-full"
                  />
                </Link>
                <span
                  className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    p.status === "live"
                      ? "bg-whatsapp/15 text-whatsapp"
                      : "bg-accent/15 text-accent"
                  }`}
                >
                  {p.status === "live" ? t.projects.statusLive : t.projects.statusWip}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs uppercase tracking-wide text-fg-muted">{pick(p.category, locale)}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg-muted">{pick(p.tagline, locale)}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.slice(0, 5).map((tech) => (
                    <span key={tech} className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-xs text-fg-muted">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
                  <Link
                    href={`/${locale}/projets/${p.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition group-hover:gap-2"
                  >
                    {t.projects.view} <Icon name="ArrowRight" className="h-4 w-4" />
                  </Link>
                  <VideoLightbox
                    videoUrl={p.videoUrl}
                    label={t.projects.watch}
                    soonLabel={t.projects.demoSoon}
                    className="!px-3 !py-1.5 text-xs"
                  />
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-fg-muted transition hover:text-fg"
                    >
                      <Icon name="ExternalLink" className="h-4 w-4" /> {t.projects.live}
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
