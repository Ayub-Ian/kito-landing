import { Mail } from 'lucide-react';
import Link from 'next/link';
import { siteConfig } from '@/lib/site';

export function LegalContactCard() {
  return (
    <section
      aria-labelledby="legal-contact-heading"
      className="mt-gutter-xl flex flex-col gap-gutter-lg rounded-xl border border-border bg-surface p-gutter-xl sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-gutter-md">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-subtle">
          <Mail aria-hidden="true" className="h-5 w-5 text-ink" strokeWidth={1.75} />
        </span>
        <div className="flex flex-col gap-gutter-xs">
          <h2 id="legal-contact-heading" className="font-title text-card-title text-ink">
            Questions about this document?
          </h2>
          {siteConfig.emails.privacy && (
            <a
              href={`mailto:${siteConfig.emails.privacy}`}
              className="font-body text-body-md font-medium text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
            >
              {siteConfig.emails.privacy}
            </a>
          )}
        </div>
      </div>
      <Link
        href="/contact"
        className="inline-flex shrink-0 items-center rounded-full border border-border px-gutter-lg py-gutter-sm font-label text-label-lg text-ink transition-colors duration-state-change hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
      >
        Contact us
      </Link>
    </section>
  );
}
