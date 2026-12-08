import { Check } from 'lucide-react';
import { Button } from '@/components/Button';
import { FloatingCard } from '@/components/FloatingCard';
import { HeroBill } from '@/components/HeroBill';
import { cn } from '@/lib/utils';

type StatusTone = 'primary' | 'amber' | 'settled';

const statusChips: { tone: StatusTone; label: string; rotate: number; position: string }[] = [
  { tone: 'primary', label: 'KES 1,500 received', rotate: -3, position: '-top-4 sm:-left-12 lg:-left-24' },
  { tone: 'amber', label: '6 tables live', rotate: 2, position: 'top-24 sm:-right-6 lg:-right-12' },
  { tone: 'settled', label: 'Table 12 fully paid', rotate: -2, position: 'bottom-20 sm:-left-10 lg:-left-20' },
];

function StatusChipContent({ tone, label }: { tone: StatusTone; label: string }) {
  return (
    <>
      {tone === 'settled' ? (
        <span
          aria-hidden="true"
          className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container"
        >
          <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className={cn('h-2 w-2 shrink-0 rounded-full', tone === 'primary' ? 'bg-primary' : 'bg-amber')}
        />
      )}
      <span className="font-label text-label-md tabular-nums text-ink">{label}</span>
    </>
  );
}

function BrandMotif() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 640 640"
      fill="currentColor"
      className="pointer-events-none absolute -right-32 top-8 hidden h-[420px] w-[420px] select-none text-border opacity-60 md:block lg:-right-48 lg:h-[640px] lg:w-[640px]"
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
    <section className="relative overflow-hidden py-16 md:py-20 lg:pb-section-xl lg:pt-section-lg">
      <BrandMotif />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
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

          <div className="flex w-full flex-col gap-gutter-md pt-gutter-xs sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/contact" className="w-full sm:w-auto">
              Talk to us
            </Button>
            <Button href="#how-it-works" variant="secondary" className="w-full sm:w-auto">
              See how it works
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center py-gutter-lg lg:col-span-6 lg:justify-end lg:pr-gutter-xl">
          <div className="relative flex w-full max-w-[340px] shrink-0 flex-col gap-gutter-md md:max-w-[380px] lg:max-w-[390px]">
            {statusChips.map((chip) => (
              <FloatingCard key={chip.label} rotate={chip.rotate} className={chip.position}>
                <StatusChipContent tone={chip.tone} label={chip.label} />
              </FloatingCard>
            ))}

            <HeroBill />

            <div className="flex flex-wrap justify-center gap-gutter-sm sm:hidden">
              {statusChips.map((chip) => (
                <span
                  key={chip.label}
                  className="inline-flex items-center gap-gutter-sm whitespace-nowrap rounded-lg border border-border bg-surface px-gutter-md py-gutter-sm text-on-surface"
                >
                  <StatusChipContent tone={chip.tone} label={chip.label} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
