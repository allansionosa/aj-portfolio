import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string;
  highlights?: readonly string[];
  links?: readonly { label: string; href: string }[];
}

const linkClassName =
  'inline-flex min-h-11 items-center gap-1 rounded-sm underline decoration-muted-foreground underline-offset-4 transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background';

export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
  highlights,
  links,
}: ResumeCardProps) => (
  <article className="space-y-3">
    <header className="flex items-start gap-3 sm:gap-4">
      <Avatar className="size-12 shrink-0 bg-muted dark:bg-foreground" aria-hidden="true">
        {logoUrl && (
          <AvatarImage src={logoUrl} alt="" className="object-contain" />
        )}
        <AvatarFallback>{altText[0]}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="text-base font-semibold leading-snug">
            {href ? (
              <Link href={href} className={linkClassName}>
                {title}
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            ) : (
              title
            )}
          </h3>
          <p className="shrink-0 text-sm tabular-nums text-muted-foreground">
            {period}
          </p>
        </div>
        {subtitle && <p className="text-base leading-snug">{subtitle}</p>}
        {!!badges?.length && (
          <div className="flex flex-wrap gap-1">
            {badges.map(badge => (
              <Badge variant="secondary" key={badge}>{badge}</Badge>
            ))}
          </div>
        )}
      </div>
    </header>
    {description && <p className="text-base leading-relaxed">{description}</p>}
    {!!highlights?.length && (
      <ul className="list-disc space-y-2 pl-5 text-base leading-relaxed marker:text-muted-foreground">
        {highlights.map(highlight => <li key={highlight}>{highlight}</li>)}
      </ul>
    )}
    {!!links?.length && (
      <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {links.map(link => (
          <Link key={link.href} href={link.href} className={linkClassName}>
            {link.label}
            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        ))}
      </div>
    )}
  </article>
);
