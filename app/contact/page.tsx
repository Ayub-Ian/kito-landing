import type { Metadata } from 'next';
import { ContactChannels } from '@/components/sections/ContactChannels';
import { ContactHero } from '@/components/sections/ContactHero';
import { ReassuranceRow } from '@/components/sections/ReassuranceRow';
import { WhatsAppBand } from '@/components/sections/WhatsAppBand';

export const metadata: Metadata = {
  title: 'Talk to us',
  description: 'Book a free 30-day pilot or chat with us on WhatsApp.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <main id="main" className="flex-1">
      <ContactHero />
      <ContactChannels />
      <WhatsAppBand />
      <ReassuranceRow />
    </main>
  );
}
