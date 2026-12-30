import type { Metadata } from 'next';
import { LegalDocCard } from '@/components/legal/LegalDocCard';
import { getLegalDocs } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Legal',
  description: 'The terms and policies that apply to guests, venues and partners using Kito.',
  alternates: { canonical: '/legal/' },
};

export default function LegalIndexPage() {
  const docs = getLegalDocs();

  return (
    <main id="main" className="flex-1">
      <div className="mx-auto flex max-w-5xl flex-col gap-gutter-xl px-5 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-section-lg">
        <header className="flex max-w-2xl flex-col gap-gutter-md">
          <h1 className="font-display text-headline-lg-mobile text-balance text-ink md:text-headline-lg">Legal</h1>
          <p className="font-body text-body-lg text-pretty text-ink-secondary">
            The terms and policies that apply to guests, venues and partners using Kito.
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2">
          {docs.map((doc) => (
            <li key={doc.slug}>
              <LegalDocCard doc={doc} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
