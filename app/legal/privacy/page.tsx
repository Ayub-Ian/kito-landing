import { Info, Lock } from 'lucide-react';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'How Kito handles guest and venue information when bills are shared and paid at the table.',
};

const policySections = [
  {
    title: 'Who we are',
    body: `Kito is a product of ${siteConfig.companyName}, based in ${siteConfig.location}. This policy explains how we handle personal information when guests view and pay a bill, and when venues contact us.`,
  },
  {
    title: 'What we collect',
    body: 'The bill and payment details needed to settle a table, such as the amount, the venue and a payment reference. Contact details you give us when you get in touch, and the basic technical data needed to keep the service running.',
  },
  {
    title: 'How we use it',
    body: 'To show live bills, process payments, post settlements back to the venue point-of-sale system, respond to enquiries and keep Kito secure.',
  },
  {
    title: 'Who we share it with',
    body: 'Payment providers and the venue that owns the bill, only as far as needed to complete a payment or support the venue.',
  },
  {
    title: 'How long we keep it',
    body: 'Payment and settlement records are kept for as long as needed for accounting and legal obligations. Enquiry records are kept only while they are being handled.',
  },
  {
    title: 'Your choices',
    body: `To ask about the information we hold about you, or to request a correction, write to ${siteConfig.emails.privacy}.`,
  },
];

export default function PrivacyPage() {
  return (
    <main id="main" className="flex-1">
      <article className="mx-auto flex max-w-3xl flex-col gap-gutter-xl px-gutter-lg py-section-lg md:px-gutter-xl md:py-section-xl">
        <header className="flex flex-col gap-gutter-md">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-container">
            <Lock aria-hidden="true" className="h-5 w-5 text-primary" strokeWidth={1.75} />
          </span>
          <h1 className="font-headline text-headline-lg-mobile text-balance text-ink md:text-headline-lg">Privacy policy</h1>
        </header>

        <div role="note" className="flex items-start gap-gutter-sm rounded-lg border border-border bg-amber-container p-gutter-md text-on-amber-container">
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.75} />
          <p className="font-body text-body-sm">
            Draft placeholder. Replace this text with the reviewed Kito privacy policy before launch.
          </p>
        </div>

        {policySections.map((section) => (
          <section key={section.title} className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-sm text-ink">{section.title}</h2>
            <p className="font-body text-body-reading text-pretty text-ink-secondary">{section.body}</p>
          </section>
        ))}
      </article>
    </main>
  );
}
