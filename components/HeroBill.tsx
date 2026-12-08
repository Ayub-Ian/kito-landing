'use client';

import { useState } from 'react';
import { KitoLogo } from '@/components/KitoLogo';
import { PhoneFrame } from '@/components/PhoneFrame';
import { cn } from '@/lib/utils';

const splitOptions = [
  { id: 'equally', label: 'Equally', amount: 1500 },
  { id: 'by-item', label: 'By item', amount: 2200 },
  { id: 'custom', label: 'Custom', amount: 1250 },
] as const;

type SplitId = (typeof splitOptions)[number]['id'];

const billItems = [
  { name: '1× Nyama Choma Platter', amount: 2200 },
  { name: '2× Tusker Lager', amount: 900 },
  { name: '1× Kachumbari & Ugali', amount: 600 },
  { name: '2× Fresh Passion Juice', amount: 800 },
];

const billTotal = billItems.reduce((sum, item) => sum + item.amount, 0);

function formatKes(amount: number): string {
  return `KES ${amount.toLocaleString('en-US')}`;
}

export function HeroBill() {
  const [selectedSplit, setSelectedSplit] = useState<SplitId>('equally');
  const shareAmount = splitOptions.find((option) => option.id === selectedSplit)?.amount ?? splitOptions[0].amount;
  const shareLabel = formatKes(shareAmount);

  return (
    <PhoneFrame>
      <div className="flex items-center justify-between border-b border-border pb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="font-title text-title-md text-ink">Table 12</span>
          <span aria-hidden="true" className="font-label text-label-sm text-ink-muted">
            ·
          </span>
          <span className="inline-flex items-center gap-gutter-xs rounded-full bg-amber-container px-gutter-sm py-gutter-xs font-label text-label-sm text-on-amber-container">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-amber" />
            LIVE
          </span>
        </div>
        <KitoLogo variant="ink" className="h-4 w-auto opacity-80" />
      </div>

      <ul className="flex flex-col gap-gutter-sm">
        {billItems.map((item) => (
          <li key={item.name} className="flex items-center justify-between gap-gutter-md">
            <span className="font-body text-body-sm text-ink">{item.name}</span>
            <span className="font-body text-body-sm tabular-nums text-ink">{formatKes(item.amount)}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-border pt-gutter-sm">
        <span className="font-label text-label-md text-ink-secondary">Total</span>
        <span className="font-title text-title-md tabular-nums text-ink">{formatKes(billTotal)}</span>
      </div>

      <div role="group" aria-label="Split bill" className="grid grid-cols-3 gap-gutter-xs rounded-lg border border-border bg-paper p-gutter-xs">
        {splitOptions.map((option) => {
          const isSelected = option.id === selectedSplit;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedSplit(option.id)}
              className={cn(
                'min-h-11 xl:min-h-0 rounded-md border px-gutter-sm py-gutter-xs font-label text-label-sm transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isSelected ? 'border-border bg-surface text-ink' : 'border-transparent text-ink-secondary hover:text-ink',
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between rounded-lg border border-border bg-paper p-gutter-md">
        <span className="font-label text-label-md text-ink-secondary">Your share</span>
        <span aria-live="polite" className="font-headline text-headline-md tabular-nums text-ink">
          {shareLabel}
        </span>
      </div>

      <button
        type="button"
        className="inline-flex w-full items-center justify-center rounded-full bg-primary px-gutter-lg py-gutter-md font-label text-label-lg text-on-primary transition-colors duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <span className="tabular-nums">{`Pay ${shareLabel}`}</span>
      </button>
    </PhoneFrame>
  );
}
