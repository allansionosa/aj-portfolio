import { Button } from '@/components/ui/button';
import type { ProjectCaseStudy } from '@/data/case-studies';
import { DATA } from '@/data/resume';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function CaseStudy({ study }: { study: ProjectCaseStudy }) {
  return (
    <main className="space-y-12 pb-16 sm:space-y-16">
      <header className="space-y-6">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to projects
        </Link>
        <div className="space-y-3">
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-7xl">
            {study.title}
          </h1>
          <p className="max-w-[36ch] text-xl leading-snug sm:text-2xl">
            {study.subtitle}
          </p>
        </div>
        <p className="text-base leading-relaxed">{study.summary}</p>
        <dl className="grid gap-4 rounded-xl bg-muted p-5 text-sm sm:grid-cols-2">
          <div className="space-y-1">
            <dt className="text-foreground/75">My role</dt>
            <dd className="font-medium">{study.role}</dd>
          </div>
          <div className="space-y-1">
            <dt className="text-foreground/75">Team project at</dt>
            <dd className="font-medium">{study.company}</dd>
          </div>
          <div className="space-y-1 sm:col-span-2">
            <dt className="text-foreground/75">Technologies used in these contributions</dt>
            <dd className="leading-relaxed">{study.technologies.join(', ')}</dd>
          </div>
        </dl>
        <Button asChild className="min-h-11 gap-2 rounded-full px-5">
          <a href={study.applicationUrl} target="_blank" rel="noopener noreferrer">
            View application
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </Button>
      </header>

      <section aria-labelledby="problem-heading" className="space-y-4">
        <h2 id="problem-heading" className="text-2xl font-semibold tracking-tight">
          The problem
        </h2>
        <p className="text-base leading-relaxed">{study.problem}</p>
      </section>

      <section aria-labelledby="contribution-heading" className="space-y-6">
        <h2 id="contribution-heading" className="text-2xl font-semibold tracking-tight">
          My contribution
        </h2>
        {study.contributions.map((contribution) => (
          <div key={contribution.title} className="space-y-2">
            <h3 className="text-lg font-semibold">{contribution.title}</h3>
            <p className="text-base leading-relaxed">{contribution.description}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="decisions-heading" className="space-y-6">
        <h2 id="decisions-heading" className="text-2xl font-semibold tracking-tight">
          Technical decisions
        </h2>
        {study.decisions.map((decision) => (
          <div key={decision.title} className="space-y-2">
            <h3 className="text-lg font-semibold">{decision.title}</h3>
            <p className="text-base leading-relaxed">{decision.description}</p>
          </div>
        ))}
        <figure className="space-y-4 rounded-xl bg-muted p-5 sm:p-6">
          <figcaption className="font-medium">{study.workflowTitle}</figcaption>
          <ol className="list-decimal space-y-4 pl-5">
            {study.workflow.map((step) => (
              <li key={step.title} className="space-y-1 pl-1">
                <p className="font-medium">{step.title}</p>
                <p className="text-sm leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      <section aria-labelledby="results-heading" className="space-y-4">
        <h2 id="results-heading" className="text-2xl font-semibold tracking-tight">
          Results
        </h2>
        <ul className="list-disc space-y-3 pl-5 text-base leading-relaxed">
          {study.results.map((result) => (
            <li key={result} className="pl-1">{result}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="evidence-heading" className="space-y-5">
        <h2 id="evidence-heading" className="text-2xl font-semibold tracking-tight">
          Evidence
        </h2>
        <p className="text-base leading-relaxed">{study.evidence}</p>
        <p className="text-sm leading-relaxed">
          These screens use the application’s frontend components with demo records
          and simulated API responses.
        </p>
        <div className="space-y-8">
          {study.evidenceImages.map((image) => (
            <figure key={image.src} className="space-y-3">
              <a
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full-size ${image.title.toLowerCase()} preview in a new tab`}
                className="block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 672px) calc(100vw - 48px), 624px"
                  className="h-auto w-full"
                />
                <span className="inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">
                  Open full-size image
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </a>
              <figcaption className="space-y-1 text-sm leading-relaxed">
                <p className="font-semibold">{image.title}</p>
                <p>{image.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="space-y-5 rounded-xl bg-muted p-5 sm:p-6">
        <h2 className="text-2xl font-semibold tracking-tight">Discuss this project</h2>
        <p className="text-base leading-relaxed">
          I’d be happy to walk through these contributions and discuss the implementation.
        </p>
        <Button asChild className="min-h-11 gap-2 rounded-full px-5">
          <a href={`mailto:${DATA.contact.email}?subject=${encodeURIComponent(`${study.title} case study`)}`}>
            Email me
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </Button>
      </footer>
    </main>
  );
}
