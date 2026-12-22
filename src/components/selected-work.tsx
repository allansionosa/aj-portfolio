import { ADDITIONAL_PROJECTS, FEATURED_PROJECTS } from '@/data/resume';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const linkClassName =
  'inline-flex min-h-11 items-center gap-2 rounded-sm underline underline-offset-4 transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

export function SelectedWork({
  headingAs: Heading = 'h2',
  showMoreLink = true,
}: {
  headingAs?: 'h1' | 'h2';
  showMoreLink?: boolean;
}) {
  return (
    <section id="projects" aria-labelledby="selected-work-heading" className="scroll-mt-8 space-y-8">
      <header className="space-y-3">
        <Heading id="selected-work-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Selected Work
        </Heading>
        <p className="max-w-[60ch] text-base leading-relaxed">
          My contributions to clinical charting and hospital administration,
          with the implementation decisions and feature evidence behind them.
        </p>
      </header>
      <div className="space-y-12">
        {FEATURED_PROJECTS.map(project => (
          <article key={project.href} className="space-y-4" aria-labelledby={`${project.title.toLowerCase()}-heading`}>
            <h3 id={`${project.title.toLowerCase()}-heading`} className="text-2xl font-semibold tracking-tight">
              <Link href={project.href} className="rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                {project.title}
              </Link>
            </h3>
            <figure className="space-y-2">
              <Link href={project.href} aria-label={`Read the ${project.title} case study`} className="relative block aspect-[16/10] bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 672px) calc(100vw - 48px), 624px"
                  className="object-contain"
                />
              </Link>
              <figcaption className="text-sm leading-relaxed text-muted-foreground">{project.imageCaption}</figcaption>
            </figure>
            <p className="max-w-[60ch] text-base leading-relaxed">{project.description}</p>
            <ul aria-label={`${project.title} technologies`} className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
            </ul>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <Link href={project.href} aria-label={`Read the ${project.title} case study`} className={`${linkClassName} font-medium`}>
                Read case study <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a href={project.applicationUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open the ${project.title} application in a new tab`} className={`${linkClassName} text-sm`}>
                Open application <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>
        ))}
      </div>
      {showMoreLink && (
        <Link href="/projects#additional-work" className={`${linkClassName} text-sm`}>
          More websites I&apos;ve worked on <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </section>
  );
}

export function AdditionalWork() {
  return (
    <section id="additional-work" aria-labelledby="additional-work-heading" className="scroll-mt-8 space-y-6">
      <header className="space-y-3">
        <h2 id="additional-work-heading" className="text-2xl font-bold tracking-tight">Additional Work</h2>
        <p className="text-base leading-relaxed">Hospital and diagnostics websites I&apos;ve worked on at Comlogik.</p>
      </header>
      <ul className="space-y-8">
        {ADDITIONAL_PROJECTS.map(project => (
          <li key={project.title}>
            <article className="grid gap-4 sm:grid-cols-[144px_1fr]">
              <a href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title}`} className="relative block aspect-[16/10] bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                <Image src={project.image} alt={`${project.title} website preview`} fill sizes="(max-width: 639px) calc(100vw - 48px), 144px" className="object-cover object-top" />
              </a>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold leading-snug">
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
                    {project.title} <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                  </a>
                </h3>
                <p className="text-base leading-relaxed">{project.description}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
