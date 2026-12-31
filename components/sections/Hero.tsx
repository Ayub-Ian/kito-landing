import { Check } from 'lucide-react';
import { Button } from '@/components/Button';
import { FloatingCard } from '@/components/FloatingCard';
import { HeroBill } from '@/components/HeroBill';
import { KitoLogo } from '@/components/KitoLogo';
import { getWhatsAppUrl } from '@/lib/site';
import { cn } from '@/lib/utils';

type StatusTone = 'primary' | 'amber' | 'settled';

const statusChips: { tone: StatusTone; label: string; rotate: number; position: string }[] = [
  { tone: 'primary', label: 'KES 4,500 received', rotate: -3, position: '-top-4 sm:-left-12 lg:-left-24' },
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
    <KitoLogo
      asset="symbol-ink"
      className="pointer-events-none absolute -right-32 top-8 hidden h-[420px] w-[420px] select-none opacity-[0.06] md:block lg:-right-48 lg:h-[640px] lg:w-[640px]"
    />
  );
}

export function Hero() {
  const whatsappUrl = getWhatsAppUrl();
  return (
    <section className="relative overflow-hidden pb-12 pt-6 md:py-20 lg:pb-section-xl lg:pt-section-lg">
      <BrandMotif />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="hero-copy flex flex-col items-start gap-gutter-md lg:col-span-6">
          <h1 className="hero-heading font-display text-display-xl-mobile text-balance text-ink md:text-display-xl">
            Every guest, every bill, handled.
          </h1>

          <p className="hero-description max-w-prose font-body text-title-lg text-pretty text-ink-secondary">
            Real-time billing that keeps pace with your floor: faster table turns, easier splits and happier guests
          </p>

          <div className="flex w-full flex-col gap-gutter-md pt-gutter-xs sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Button href="/contact" analyticsEvent="pilot_click" className="w-full sm:w-auto">
              Start a free 30-day pilot
            </Button>
            {whatsappUrl ? (
              <Button href={whatsappUrl} external variant="secondary" analyticsEvent="whatsapp_click" className="w-full sm:w-auto">
                Contact Us
              </Button>
            ) : (
              <button type="button" disabled title="WhatsApp contact details are being updated" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-border px-gutter-lg font-label text-label-lg text-ink-secondary sm:w-auto">
                Contact Us
                <span className="sr-only"> (contact details coming soon)</span>
              </button>
            )}
          </div>
          {!whatsappUrl && <p className="font-body text-body-sm text-ink-secondary">WhatsApp contact details are being updated.</p>}
          <p className="font-body text-body-sm text-ink-secondary">
            Free for venues · No new hardware · Works with your existing POS · Live in under a week
          </p>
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
