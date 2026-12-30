import type { Metadata } from 'next';
import { ContactChannels } from '@/components/sections/ContactChannels';
import { ContactHero } from '@/components/sections/ContactHero';
import { ReassuranceRow } from '@/components/sections/ReassuranceRow';
import { WhatsAppBand } from '@/components/sections/WhatsAppBand';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Talk to the Kito team about pay-at-the-table for your restaurant, bar or hotel in Kenya.',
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
