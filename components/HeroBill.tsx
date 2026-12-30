import { KitoLogo } from '@/components/KitoLogo';
import { PhoneFrame } from '@/components/PhoneFrame';

const billItems = [
  { name: '1 × Nyama choma platter', amount: 'KES 2,200' },
  { name: '2 × Tusker lager', amount: 'KES 900' },
  { name: '1 × Kachumbari & ugali', amount: 'KES 600' },
  { name: '2 × Fresh passion juice', amount: 'KES 800' },
];

export function HeroBill() {
  return (
    <PhoneFrame>
      <div className="flex items-center justify-between border-b border-border pb-gutter-md">
        <span className="font-title text-title-md text-ink">Table 12</span>
        <KitoLogo asset="symbol-ink" className="h-5 w-5" />
      </div>
      <p className="font-label text-label-sm text-ink-secondary">Sample bill · Line totals</p>
      <ul className="flex flex-col gap-gutter-sm">
        {billItems.map((item) => (
          <li key={item.name} className="flex items-center justify-between gap-gutter-md">
            <span className="font-body text-body-sm text-ink">{item.name}</span>
            <span className="shrink-0 font-body text-body-sm tabular-nums text-ink">{item.amount}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-border pt-gutter-md">
        <span className="font-label text-label-md text-ink-secondary">Total</span>
        <span className="font-title text-title-md tabular-nums text-ink">KES 4,500</span>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-surface-subtle p-gutter-md">
        <span className="font-label text-label-md text-ink">Paid in full</span>
        <span className="font-label text-label-md tabular-nums text-ink">KES 4,500</span>
      </div>
    </PhoneFrame>
  );
}
