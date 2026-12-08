import { ClosingBand } from '@/components/sections/ClosingBand';
import { FeatureCards } from '@/components/sections/FeatureCards';
import { Hero } from '@/components/sections/Hero';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { IntegrationBand } from '@/components/sections/IntegrationBand';
import { VenueTypes } from '@/components/sections/VenueTypes';
import { VenuesDashboard } from '@/components/sections/VenuesDashboard';

export default function HomePage() {
  return (
    <main id="main" className="flex-1">
      <Hero />
      <IntegrationBand />
      <FeatureCards />
      <HowItWorks />
      <VenuesDashboard />
      <VenueTypes />
      <ClosingBand />
    </main>
  );
}
