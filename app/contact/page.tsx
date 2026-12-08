import type { Metadata } from 'next';
import { ContactChannels } from '@/components/sections/ContactChannels';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Talk to the Kito team about pay-at-the-table for your restaurant, bar or hotel in Kenya.',
};

export default function ContactPage() {
  return (
    <main id="main" className="flex-1">
      <section className="py-section-lg md:py-section-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-gutter-lg px-gutter-lg md:px-gutter-xl">
          <h1 className="max-w-3xl font-display text-display-xl-mobile text-balance text-ink md:text-display-lg">
            Talk to the Kito team.
          </h1>
          <p className="max-w-prose font-body text-title-lg text-pretty text-ink-secondary">
            Tell us about your venue and we will show you how Kito fits your floor.
          </p>
        </div>
      </section>

      <ContactChannels />
    </main>
  );
}
