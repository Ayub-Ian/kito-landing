import { ClosingBand } from '@/components/sections/ClosingBand';
import { FeatureCards } from '@/components/sections/FeatureCards';
import { Faq } from '@/components/sections/Faq';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { IntegrationBand } from '@/components/sections/IntegrationBand';
import { PilotBand } from '@/components/sections/PilotBand';
import { VenueTypes } from '@/components/sections/VenueTypes';
import { VenuesDashboard } from '@/components/sections/VenuesDashboard';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  alternates: siteConfig.url ? { canonical: siteConfig.url } : undefined,
};

export default function HomePage() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <IntegrationBand />
      <FeatureCards />
      <HowItWorks />
      {/* <PilotBand /> */}
      <VenuesDashboard />
      <VenueTypes />
      <Faq />
      <ClosingBand />
    </main>
  );
}
import type { Metadata } from 'next';
