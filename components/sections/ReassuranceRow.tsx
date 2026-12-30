import { MapPin, Plug, Smartphone } from 'lucide-react';
import { IconCircle } from '@/components/IconCircle';

const assurances = [
  { icon: Smartphone, label: 'No new hardware' },
  { icon: Plug, label: 'Works with Odoo and Syrve' },
  { icon: MapPin, label: 'Built in Nairobi' },
] as const;

export function ReassuranceRow() {
  return (
    <section className="w-full border-t border-border bg-paper py-section-md">
      <ul className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-lg px-5 sm:px-6 md:grid-cols-3 lg:px-8">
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
