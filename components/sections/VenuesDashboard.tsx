import { Bell, RefreshCw, Wallet } from 'lucide-react';
import { Button } from '@/components/Button';
import { FeatureCopy } from '@/components/FeatureCopy';
import { KitoLogo } from '@/components/KitoLogo';
import { SectionHeading } from '@/components/SectionHeading';
import { cn } from '@/lib/utils';

type TableStatus = 'paid' | 'open' | 'part-paid';

const tables: { id: string; status: TableStatus; amount: string }[] = [
  { id: 'T-01', status: 'paid', amount: 'KES 4,200' },
  { id: 'T-02', status: 'open', amount: 'KES 2,850' },
  { id: 'T-03', status: 'part-paid', amount: 'KES 3,000' },
  { id: 'T-04', status: 'paid', amount: 'KES 6,200' },
  { id: 'T-05', status: 'open', amount: 'KES 1,900' },
  { id: 'T-12', status: 'paid', amount: 'KES 4,500' },
];

const statusLabels: Record<TableStatus, string> = {
  paid: 'Paid',
  open: 'Open',
  'part-paid': 'Part-paid',
};

const statusClasses: Record<TableStatus, string> = {
  paid: 'bg-primary-container text-on-primary-container',
  open: 'border border-border bg-surface text-ink-secondary',
  'part-paid': 'bg-amber-container text-on-amber-container',
};

const livePayments = [
  { table: 'Table 12', method: 'M-Pesa · Just now', amount: 'KES 1,500' },
  { table: 'Table 04', method: 'Visa · 2m ago', amount: 'KES 6,200' },
  { table: 'Table 03', method: 'M-Pesa · 4m ago', amount: 'KES 3,000' },
];

const venuePoints = [
  {
    icon: RefreshCw,
    title: 'Synced to your POS',
    body: 'Every payment closes the check automatically with no manual re-keying.',
  },
  {
    icon: Wallet,
    title: 'Pay any way your guests prefer',
    body: 'M-Pesa, cards, and mobile wallets in one calm checkout flow.',
  },
  {
    icon: Bell,
    title: 'Real-time alerts when a table pays',
    body: 'Waitstaff and managers see every partial and full settlement the second it lands.',
  },
];

function DashboardPanel() {
  return (
    <div className="flex flex-col gap-gutter-lg rounded-xl border border-border bg-surface p-gutter-lg md:p-gutter-xl lg:col-span-8">
      <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-border pb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <KitoLogo asset="symbol-ink" className="h-5 w-5" />
          <span className="font-title text-title-md text-ink">Main Dining Floor</span>
          <span className="inline-flex items-center gap-gutter-xs whitespace-nowrap rounded-full bg-amber-container px-gutter-sm py-gutter-xs font-label text-label-sm text-on-amber-container">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden="true" />
            6 active
          </span>
        </div>
        <span className="font-label text-label-md tabular-nums text-ink-secondary">Today · KES 148,500 settled</span>
      </div>

      <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-12">
        <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2 md:col-span-7">
          {tables.map((table, index) => (
            <div
              key={table.id}
              className={cn(
                'flex flex-col gap-gutter-sm rounded-lg border border-border bg-paper p-gutter-md',
                index >= 4 && 'hidden sm:flex',
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-gutter-xs">
                <span className="shrink-0 font-label text-label-md text-ink">{table.id}</span>
                <span className={cn('shrink-0 rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm', statusClasses[table.status])}>
                  {statusLabels[table.status]}
                </span>
              </div>
              <span className="whitespace-nowrap font-title text-title-md tabular-nums text-ink">{table.amount}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-gutter-md rounded-lg border border-border bg-paper p-gutter-md md:col-span-5">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-ink">Live payments</span>
            <span className="h-2 w-2 rounded-full bg-amber" aria-hidden="true" />
          </div>
          <ul className="flex flex-col gap-gutter-sm">
            {livePayments.map((payment) => (
              <li key={payment.table} className="flex items-center justify-between border-b border-border pb-gutter-sm last:border-b-0 last:pb-0">
                <div className="flex flex-col">
                  <span className="font-label text-label-md text-ink">{payment.table}</span>
                  <span className="font-body text-body-sm text-ink-secondary">{payment.method}</span>
                </div>
                <span className="font-label text-label-md tabular-nums text-primary">{payment.amount}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function VenuesDashboard() {
  return (
    <section id="for-venues" className="scroll-mt-24 border-t border-border py-16 md:py-20 lg:py-section-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Live dashboard"
          description="Every table, every payment, live on one screen."
        >
          Know when every bill is settled.
        </SectionHeading>

        <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
          <DashboardPanel />

          <div className="flex flex-col items-start gap-gutter-lg lg:col-span-4">
            <div className="flex w-full flex-col gap-gutter-md">
              {venuePoints.map((point, index) => (
                <div
                  key={point.title}
                  className={cn('flex flex-col gap-gutter-xs', index < venuePoints.length - 1 && 'border-b border-border pb-gutter-md')}
                >
                  <FeatureCopy icon={point.icon} title={point.title} body={point.body} />
                </div>
              ))}
            </div>

            <Button href="/contact">Talk to us</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
