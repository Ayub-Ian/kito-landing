import { type LegalDoc, formatLegalDate } from '@/lib/legal';
import { LegalIcon } from './LegalIcon';

type LegalDocHeaderProps = {
  doc: LegalDoc;
};

export function LegalDocHeader({ doc }: LegalDocHeaderProps) {
  return (
    <header className="flex flex-col gap-gutter-md">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-subtle">
        <LegalIcon name={doc.icon} className="h-5 w-5 text-ink" />
      </span>
      <p className="font-label text-label-sm uppercase tracking-wider text-ink-secondary">LEGAL</p>
      <h1 className="font-display text-display-lg-mobile text-balance text-ink md:text-headline-lg">{doc.title}</h1>
      <p className="font-body text-body-md text-ink-secondary md:text-body-sm">
        {`Effective ${formatLegalDate(doc.effective)} · Last updated ${formatLegalDate(doc.updated)}`}
      </p>
      {doc.draft && (
        <p className="flex w-fit items-center gap-gutter-sm rounded-full bg-amber-container px-gutter-md py-gutter-xs font-label text-label-md text-on-amber-container">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber" />
          Draft: placeholder text, not yet in force
        </p>
      )}
    </header>
  );
}
