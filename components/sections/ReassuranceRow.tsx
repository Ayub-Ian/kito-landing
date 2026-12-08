import { Lock, MapPin, ShieldCheck } from 'lucide-react';
import { IconCircle } from '@/components/IconCircle';

const assurances = [
  { icon: Lock, label: 'Encrypted payments' },
  { icon: ShieldCheck, label: 'Kenya Data Protection Act compliant' },
  { icon: MapPin, label: 'Built in Nairobi' },
] as const;

export function ReassuranceRow() {
  return (
    <section className="w-full border-t border-border bg-paper py-section-md">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-lg px-gutter-lg md:grid-cols-3 md:px-gutter-xl">
        {assurances.map(({ icon, label }) => (
          <li key={label} className="flex items-center gap-gutter-md">
            <IconCircle icon={icon} />
            <span className="font-title text-title-md text-ink">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
