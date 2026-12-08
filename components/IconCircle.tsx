import type { LucideIcon } from 'lucide-react';

export function IconCircle({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface-subtle">
      <Icon aria-hidden="true" className="h-5 w-5 text-ink" strokeWidth={1.75} />
    </span>
  );
}
