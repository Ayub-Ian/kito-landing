import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export function SectionHeading({ id, className, children }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className={cn(
        'font-headline text-headline-lg-mobile text-balance text-ink md:text-headline-lg',
        className,
      )}
    >
      {children}
    </h2>
  );
}
