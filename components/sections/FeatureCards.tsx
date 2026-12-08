import { Receipt, Timer, Users } from 'lucide-react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { FeatureCopy } from '@/components/FeatureCopy';
import { SectionHeading } from '@/components/SectionHeading';

const pillClasses = 'rounded-full bg-primary-container px-gutter-sm py-gutter-xs font-label text-label-sm text-on-primary-container';
const snippetClasses = 'flex flex-col gap-gutter-sm rounded-lg border border-border bg-paper p-gutter-md';

export function FeatureCards() {
  return (
    <section className="py-16 md:py-20 lg:py-section-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="For your team"
          description="Live bills, flexible splits and faster turns, without the wait."
        >
          Keep the floor flowing.
        </SectionHeading>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <div className={snippetClasses}>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-ink">Guest 1 · Amina</span>
                <span className={pillClasses}>Paid</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-ink">Guest 2 · Brian</span>
                <span className={pillClasses}>Paid</span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-gutter-sm">
                <span className="font-body text-body-sm text-ink-secondary">Guest 3 · Remaining</span>
                <span className="whitespace-nowrap font-label text-label-md tabular-nums text-ink">KES 1,500</span>
              </div>
            </div>
            <FeatureCopy
              icon={Users}
              title="Group bills, split your way"
              body="Guests divide the cheque equally, by item, or by custom amount without waiting on a calculator."
            />
          </Card>

          <Card>
            <div className={snippetClasses}>
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-ink-secondary">Table 07 · Synced</span>
                <span className="h-2 w-2 rounded-full bg-amber" aria-hidden="true" />
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-ink">2× Flat White</span>
                <span className="font-body text-body-sm tabular-nums text-ink">KES 900</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-body-sm text-ink">1× Grilled Tilapia</span>
                <span className="font-body text-body-sm tabular-nums text-ink">KES 1,650</span>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-gutter-sm">
                <span className="font-label text-label-md text-ink-secondary">Live total</span>
                <span className="font-label text-label-md tabular-nums text-ink">KES 2,550</span>
              </div>
            </div>
            <FeatureCopy
              icon={Receipt}
              title="Live bill transparency"
              body="Every drink and dish appears on the table's phone the moment it hits your POS."
            />
          </Card>

          <Card className="md:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-gutter-md rounded-lg border border-border bg-paper p-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-ink">Table 08</span>
                <span className="inline-flex items-center gap-gutter-xs rounded-full bg-primary-container px-gutter-sm py-gutter-xs font-label text-label-sm text-on-primary-container">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  Paid
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-border pt-gutter-sm">
                <span className="font-body text-body-sm text-ink-secondary">Settled via M-Pesa</span>
                <span className="font-headline text-headline-sm tabular-nums text-ink">KES 3,800</span>
              </div>
            </div>
            <FeatureCopy
              icon={Timer}
              title="Faster table turns"
              body="Reclaim up to 15 minutes per seating by removing the bill-and-PDQ back-and-forth."
            />
          </Card>
        </div>

        <Button href="/contact" className="self-start">
          Talk to us
        </Button>
      </div>
    </section>
  );
}
