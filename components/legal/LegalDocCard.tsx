import Link from 'next/link';
import { type LegalDoc } from '@/lib/legal';
import { LegalIcon } from './LegalIcon';

type LegalDocCardProps = {
  doc: LegalDoc;
};

export function LegalDocCard({ doc }: LegalDocCardProps) {
  return (
    <Link
      href={`/legal/${doc.slug}`}
      className="group flex h-full flex-col gap-gutter-md rounded-xl border border-border bg-surface p-gutter-xl transition-colors duration-state-change hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="flex items-center justify-between gap-gutter-md">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-container">
          <LegalIcon name={doc.icon} className="h-5 w-5 text-primary" />
        </span>
        {doc.draft && (
          <span className="rounded-full bg-amber-container px-gutter-sm py-gutter-xs font-label text-label-sm text-on-amber-container">
            Draft
          </span>
        )}
      </div>
      <div className="flex flex-col gap-gutter-xs">
        <h2 className="font-headline text-headline-sm text-ink">{doc.title}</h2>
        <p className="font-body text-body-md text-pretty text-ink-secondary">{doc.description}</p>
      </div>
      <span className="mt-auto font-label text-label-md text-primary group-hover:underline">Read →</span>
    </Link>
  );
}
