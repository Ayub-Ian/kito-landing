import { Check, ScanLine, Smartphone, Split } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { FeatureCopy } from '@/components/FeatureCopy';
import { KitoLogo } from '@/components/KitoLogo';
import { SectionHeading } from '@/components/SectionHeading';
import { StepCarousel } from '@/components/sections/StepCarousel';

const tableGrainPaths = [
  'M0 28 Q90 24 180 29 T360 26',
  'M0 64 Q120 69 240 62 T360 66',
  'M0 104 Q85 99 175 106 T360 102',
  'M0 148 Q110 153 220 146 T360 150',
  'M0 188 Q95 183 190 190 T360 186',
];

const splitGuests = [
  { initial: 'A', isActive: true },
  { initial: 'B', isActive: true },
  { initial: 'C', isActive: false },
];

function TableStage({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative flex h-[220px] items-center justify-center overflow-hidden rounded-lg border border-border bg-table-wood"
      style={{ perspective: 700 }}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 360 220"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
        strokeWidth={1}
        className="pointer-events-none absolute inset-0 h-full w-full text-table-grain opacity-30"
      >
        {tableGrainPaths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      {children}
    </div>
  );
}

function LyingPhone({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative z-10 w-56 rounded-[22px] bg-ink p-1.5"
      style={{ transform: 'rotateX(20deg) rotateZ(-3deg)', boxShadow: '0 22px 32px -10px rgba(14, 14, 15, 0.34)' }}
    >
      <div className="flex flex-col gap-gutter-sm overflow-hidden rounded-[17px] bg-surface px-gutter-sm py-gutter-md">
        {children}
      </div>
    </div>
  );
}

function ScanIllustration() {
  return (
    <div className="relative z-10 flex flex-col items-center" style={{ transform: 'rotateX(10deg)' }}>
      <div
        className="flex w-36 flex-col items-center gap-gutter-xs rounded-md border border-border bg-surface px-gutter-sm py-gutter-sm text-center"
        style={{ boxShadow: '0 18px 28px -8px rgba(14, 14, 15, 0.22)' }}
      >
        <span className="font-body text-[9px] leading-3 text-ink-secondary">Scan to see and pay your bill</span>
        <svg aria-hidden="true" focusable="false" viewBox="0 0 36 36" fill="currentColor" className="h-11 w-11 text-ink">
          <path d="M2 2h12v12H2V2zm3 3v6h6V5H5zm2 2h2v2H7V7zm15-5h12v12H22V2zm3 3v6h6V5h-6zm2 2h2v2h-2V7zM2 22h12v12H2V22zm3 3v6h6v-6H5zm2 2h2v2H7v-2zm11-11h4v4h-4v-4zm6 0h4v4h-4v-4zm-6 6h4v4h-4v-4zm6 6h4v4h-4v-4zm-6 2h4v4h-4v-4zm10-6h4v4h-4v-4zm0 6h4v4h-4v-4z" />
        </svg>
        <span className="font-label text-[9px] leading-[11px] uppercase tracking-wider text-ink">Table 12</span>
      </div>
      <div className="-mt-px h-2.5 w-28 rounded-sm bg-ink" style={{ boxShadow: '0 10px 18px -2px rgba(14, 14, 15, 0.35)' }} />
    </div>
  );
}

function SplitIllustration() {
  return (
    <LyingPhone>
      <div className="grid grid-cols-3 rounded-full border border-border bg-paper p-0.5 text-center">
        <span className="rounded-full bg-primary-container py-0.5 font-label text-[9px] leading-[14px] text-on-primary-container">
          Equally
        </span>
        <span className="py-0.5 font-label text-[9px] leading-[14px] text-ink-secondary">By item</span>
        <span className="py-0.5 font-label text-[9px] leading-[14px] text-ink-secondary">Custom</span>
      </div>
      <div className="grid grid-cols-3 items-center gap-gutter-xs pt-gutter-xs">
        {splitGuests.map((guest) => (
          <div key={guest.initial} className="flex flex-col items-center gap-1">
            <div
              className={
                guest.isActive
                  ? 'flex h-8 w-8 items-center justify-center rounded-full border border-primary bg-primary-container'
                  : 'flex h-8 w-8 items-center justify-center rounded-full border border-border bg-paper'
              }
            >
              <span
                className={
                  guest.isActive
                    ? 'font-label text-[10px] font-semibold text-primary'
                    : 'font-label text-[10px] font-semibold text-ink-secondary'
                }
              >
                {guest.initial}
              </span>
            </div>
            <span className="whitespace-nowrap font-label text-[9px] font-semibold leading-3 tabular-nums text-ink">
              KES 1,500
            </span>
          </div>
        ))}
      </div>
    </LyingPhone>
  );
}

function PayIllustration() {
  return (
    <LyingPhone>
      <div className="flex flex-col items-center gap-gutter-xs text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-container">
          <Check aria-hidden="true" className="h-6 w-6 text-primary" strokeWidth={2.25} />
        </span>
        <span className="font-headline text-title-md text-ink">Paid</span>
        <span className="whitespace-nowrap font-label text-[11px] leading-4 tabular-nums text-ink-secondary">
          KES 1,500 · M-Pesa
        </span>
      </div>
    </LyingPhone>
  );
}

const stepHeadingClasses = 'font-headline text-headline-sm text-ink';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-t border-border py-16 md:py-20 lg:py-section-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-gutter-md md:flex-row md:items-end">
          <SectionHeading>Scan. Split. Pay.</SectionHeading>
          <Button href="/contact" className="w-fit">
            Talk to us
          </Button>
        </div>

        <StepCarousel>
          <Card>
            <TableStage>
              <ScanIllustration />
            </TableStage>
            <FeatureCopy
              icon={ScanLine}
              title="Scan"
              body="Guests point their camera at the table QR to open their live bill in the browser."
              headingClassName={stepHeadingClasses}
            />
          </Card>

          <Card>
            <TableStage>
              <SplitIllustration />
            </TableStage>
            <FeatureCopy
              icon={Split}
              title="Split"
              body="Everyone picks what they are paying for—equally, by item, or a custom amount."
              headingClassName={stepHeadingClasses}
            />
          </Card>

          <Card>
            <TableStage>
              <PayIllustration />
            </TableStage>
            <FeatureCopy
              icon={Smartphone}
              title="Pay"
              body="Guests settle in seconds from their phone and your floor sees the payment immediately."
              headingClassName={stepHeadingClasses}
            />
          </Card>
        </StepCarousel>
      </div>
    </section>
  );
}
