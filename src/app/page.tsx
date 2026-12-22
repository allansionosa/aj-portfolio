import BlurFade from '@/components/magicui/blur-fade';
import { SelectedWork } from '@/components/selected-work';
import { ResumeCard } from '@/components/resume-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DATA } from '@/data/resume';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import Image from 'next/image';

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      <section id="hero" aria-labelledby="hero-heading">
        <div className="mx-auto w-full max-w-2xl space-y-6">
          <div className="flex items-start justify-between gap-4 sm:gap-6">
            <div className="min-w-0 flex-1 space-y-3">
              <h1
                id="hero-heading"
                className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl"
              >
                {DATA.name}
              </h1>
              <p className="text-xl font-medium leading-snug sm:text-2xl">
                {DATA.role}
              </p>
            </div>
            <Image
              src={DATA.avatarUrl}
              alt={DATA.name}
              width={96}
              height={96}
              preload
              className="size-16 shrink-0 rounded-full object-cover sm:size-24"
            />
          </div>
          <p className="max-w-[58ch] text-base leading-relaxed sm:text-lg">
            {DATA.description}
          </p>
          <p className="text-sm text-muted-foreground">{DATA.heroLocation}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild className="min-h-11 gap-2 rounded-full px-5">
              <a href="#projects">
                View selected work
                <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="secondary"
              className="min-h-11 gap-2 rounded-full px-5"
            >
              <a
                href="/Allan-Sionosa-Resume.pdf"
                download="Allan-Sionosa-Resume.pdf"
              >
                <Download aria-hidden="true" className="size-4" />
                Download résumé
              </a>
            </Button>
          </div>
          <div>
            <a
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm text-sm underline decoration-muted-foreground underline-offset-4 transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="break-all">{DATA.contact.email}</span>
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </div>
        </div>
      </section>
      <SelectedWork />
      <section id="work" aria-labelledby="work-heading">
        <div className="space-y-6">
          <h2 id="work-heading" className="text-xl font-bold">Work Experience</h2>
          <div className="space-y-8">
            {DATA.work.map(work => (
              <ResumeCard
                key={work.company}
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                href={'href' in work ? work.href : undefined}
                badges={work.badges}
                period={`${work.start} - ${work.end ?? 'Present'}`}
                highlights={work.highlights}
                links={work.links}
              />
            ))}
          </div>
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-wrap gap-1">
            {DATA.skills.map((skill, id) => (
              <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
                <Badge key={skill}>{skill}</Badge>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="about" aria-labelledby="about-heading" className="space-y-3">
        <h2 id="about-heading" className="text-xl font-bold">About</h2>
        <p className="max-w-[60ch] text-base leading-relaxed">{DATA.summary}</p>
      </section>
      <section id="training" aria-labelledby="training-heading">
        <div className="space-y-6">
          <h2 id="training-heading" className="text-xl font-bold">Technical Training</h2>
          {DATA.training.map(training => (
            <ResumeCard
              key={training.organization}
              logoUrl={training.logoUrl}
              altText={training.organization}
              title={training.organization}
              subtitle={training.title}
              period={`${training.start} - ${training.end}`}
              description={training.description}
            />
          ))}
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.school}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                key={education.school}
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                subtitle={education.degree}
                period={`${education.start} - ${education.end}`}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="contact" aria-labelledby="contact-heading">
        <div className="w-full space-y-3 py-12 text-center">
          <h2 id="contact-heading" className="text-3xl font-bold tracking-tight">
            Get in touch
          </h2>
          <p className="mx-auto max-w-[60ch] text-base leading-relaxed">
            Interested in working together? Email me or connect with me on LinkedIn.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
            <a
              href={`mailto:${DATA.contact.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm underline underline-offset-4 transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              {DATA.contact.email}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href={DATA.contact.social.LinkedIn.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm underline underline-offset-4 transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
