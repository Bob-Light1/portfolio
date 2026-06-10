import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, pick, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { projects, getProject } from "@/content/projects";
import { profile } from "@/content/profile";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/Button";
import Image from "next/image";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { VideoLightbox } from "@/components/ui/VideoLightbox";

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const l: Locale = isLocale(locale) ? locale : "fr";
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${profile.name}`,
    description: pick(project.tagline, l),
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const l = locale as Locale;
  const t = getDictionary(l);
  const project = getProject(slug);
  if (!project) notFound();

  const blocks = [
    { title: t.projects.problem, body: pick(project.problem, l) },
    { title: t.projects.solution, body: pick(project.solution, l) },
    { title: t.projects.build, body: pick(project.build, l) },
  ];

  return (
    <article className="pb-24 pt-28">
      <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
        <Reveal>
          <Link
            href={`/${l}#projects`}
            className="inline-flex items-center gap-1 text-sm font-medium text-fg-muted transition hover:text-fg"
          >
            <Icon name="ArrowRight" className="h-4 w-4 rotate-180" /> {t.projects.back}
          </Link>

          <p className="mt-6 font-mono text-xs uppercase tracking-wide text-primary">{pick(project.category, l)}</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-5xl">{project.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-fg-muted">{pick(project.tagline, l)}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <LinkButton href={project.liveUrl} variant="primary" external>
                <Icon name="ExternalLink" className="h-4 w-4" /> {t.projects.live}
              </LinkButton>
            )}
            {project.githubUrl && (
              <LinkButton href={project.githubUrl} variant="secondary" external>
                <Icon name="Github" className="h-4 w-4" /> {t.projects.code}
              </LinkButton>
            )}
            {project.downloadUrl && (
              <LinkButton href={project.downloadUrl} variant="secondary" external>
                <Icon name="Download" className="h-4 w-4" /> PDF
              </LinkButton>
            )}
            <VideoLightbox videoUrl={project.videoUrl} label={t.projects.watch} soonLabel={t.projects.demoSoon} />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-2xl border border-border">
            <ProjectCover
              name={project.name}
              gradient={project.gradient}
              coverImage={project.coverImage}
              className="aspect-[16/9] w-full"
              priority
              sizes="(max-width: 896px) 100vw, 896px"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span key={tech} className="rounded-lg bg-surface-2 px-3 py-1 font-mono text-xs text-fg-muted">
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 space-y-10">
          {blocks.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <section>
                <h2 className="font-display text-xl font-semibold text-primary">{b.title}</h2>
                <p className="mt-3 leading-relaxed text-fg-muted">{b.body}</p>
              </section>
            </Reveal>
          ))}
        </div>

        {project.screenshots && project.screenshots.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {project.screenshots.map((src, i) => (
              <Reveal key={src} delay={i * 0.05}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border">
                  <Image
                    src={src}
                    alt={`${project.name} — ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={0.1}>
          <div className="mt-14 rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-surface to-tertiary/10 p-8 text-center">
            <p className="font-display text-xl font-semibold">{t.projects.similar}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <LinkButton href={profile.whatsapp} variant="whatsapp" external>
                {t.contact.whatsapp}
              </LinkButton>
              <LinkButton href={`/${l}#contact`} variant="secondary">
                {t.nav.contact}
              </LinkButton>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
