import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  description?: string;
  className?: string;
  children: ReactNode;
};

export function SectionHeading({ id, eyebrow, description, className, children }: SectionHeadingProps) {
  return (
    <div className={cn('flex max-w-[640px] flex-col gap-gutter-sm', className)}>
      <p className="font-title text-eyebrow uppercase text-ink-secondary">{eyebrow}</p>
      <h2 id={id} className="font-title text-section-title-mobile text-balance text-ink md:text-section-title">
        {children}
      </h2>
      {description && (
        <p className="max-w-[560px] font-body text-body-lg text-pretty text-ink-secondary">{description}</p>
      )}
    </div>
  );
}
