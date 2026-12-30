import { Button } from '@/components/Button';
import { KitoLogo } from '@/components/KitoLogo';
import { getWhatsAppUrl } from '@/lib/site';
import { Check } from 'lucide-react';

const points = [
  'Every table set up and tested with your team before go-live.',
  'Guests can still pay the usual way.',
  'Stop any time and we delete your data.',
];

export function ClosingBand() {
  const whatsappUrl = getWhatsAppUrl();
  return (
    <section id="talk-to-us" className="relative w-full overflow-hidden bg-ink py-16 text-on-ink md:py-20 lg:py-section-xl">
      <KitoLogo
        asset="symbol-paper"
        className="pointer-events-none absolute -right-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 select-none opacity-[0.04] lg:-right-48 lg:h-[640px] lg:w-[640px]"
      />
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-gutter-lg px-5 sm:px-6 lg:px-8">
        <h2 className="font-display text-section-title-mobile  md:text-section-title">
          Try Kito free for 30 days.
        </h2>
        <ul className="flex flex-col gap-gutter-md">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-gutter-sm font-body text-body-lg ">
              <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0" />
              {point}
            </li>
          ))}
        </ul>
        <Button href="/contact" analyticsEvent="pilot_click" variant="primary-inverse">Start a free 30-day pilot</Button>
      </div>
    </section>
  );
}
