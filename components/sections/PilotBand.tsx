import { Check } from 'lucide-react';
import { Button } from '@/components/Button';

const points = [
  'Every table set up and tested with your team before go-live.',
  'Guests can still pay the usual way.',
  'Stop any time and we delete your data.',
];

export function PilotBand() {
  return (
    <section className="bg-surface-subtle py-16 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-gutter-lg px-5 sm:px-6 lg:px-8">
        <h2 className="font-display text-section-title-mobile text-ink md:text-section-title">
          Try Kito free for 30 days.
        </h2>
        <ul className="flex flex-col gap-gutter-md">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-gutter-sm font-body text-body-lg text-ink">
              <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0" />
              {point}
            </li>
          ))}
        </ul>
        <Button href="/contact" analyticsEvent="pilot_click">Start a free 30-day pilot</Button>
      </div>
    </section>
  );
}
