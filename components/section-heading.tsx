import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel = 'View all',
}: {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-6 mb-8 md:mb-12">
      <div>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="font-display text-3xl md:text-5xl font-medium tracking-tight text-balance">
          {title}
        </h2>
      </div>
      {href && (
        <Link
          href={href}
          className="group hidden sm:inline-flex items-center gap-1.5 text-sm text-mute hover:text-gold transition-colors whitespace-nowrap"
        >
          {linkLabel}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      )}
    </div>
  );
}
