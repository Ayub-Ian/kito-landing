import { Check } from 'lucide-react';
import { Button } from '@/components/Button';
import { FloatingCard } from '@/components/FloatingCard';
import { HeroBill } from '@/components/HeroBill';

function BrandMotif() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 640 640"
      fill="currentColor"
      className="pointer-events-none absolute -right-48 top-8 h-[640px] w-[640px] select-none text-border opacity-60"
    >
      <path
        fillRule="evenodd"
        d="M320 18C153.2 18 18 153.2 18 320s135.2 302 302 302 302-135.2 302-302S486.8 18 320 18zm0 472.8L149.2 320 320 149.2 490.8 320 320 490.8z"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-section-lg pt-section-md md:pb-section-xl md:pt-section-lg">
      <BrandMotif />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-gutter-lg md:px-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col items-start gap-gutter-lg lg:col-span-6">
          <span className="inline-flex items-center gap-gutter-sm rounded-full border border-border bg-surface px-gutter-md py-gutter-xs font-label text-label-sm uppercase tracking-wider text-ink-secondary">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber" />
            {'Kito for food & beverage'}
          </span>

          <h1 className="font-display text-display-xl-mobile text-balance text-ink md:text-display-xl">
            Every guest, every bill, handled.
          </h1>

          <p className="max-w-prose font-body text-title-lg text-pretty text-ink-secondary">
            Real-time billing that keeps pace with your floor: faster table turns, easier splits and happier guests.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <Button href="/contact">Talk to us</Button>
            <Button href="#how-it-works" variant="secondary">
              See how it works
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center py-gutter-lg lg:col-span-6 lg:justify-end lg:pr-gutter-xl">
          <div className="relative w-[390px] max-w-full shrink-0">
            <FloatingCard rotate={-3} className="-left-24 -top-4">
              <span className="h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-label text-label-md tabular-nums text-ink">KES 1,500 received</span>
            </FloatingCard>

            <FloatingCard rotate={2} className="-right-12 top-24">
              <span className="h-2 w-2 shrink-0 rounded-full bg-amber" aria-hidden="true" />
              <span className="font-label text-label-md tabular-nums text-ink">6 tables live</span>
            </FloatingCard>

            <FloatingCard rotate={-2} className="-left-20 bottom-20">
              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                <Check aria-hidden="true" className="h-2.5 w-2.5" strokeWidth={2.5} />
              </span>
              <span className="font-label text-label-md text-ink">Table 12 fully paid</span>
            </FloatingCard>

            <HeroBill />
          </div>
        </div>
      </div>
    </section>
  );
}
