import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type FloatingCardProps = {
  className: string;
  rotate: number;
  children: ReactNode;
};

export function FloatingCard({ className, rotate, children }: FloatingCardProps) {
  return (
    <div
      className={cn(
        'absolute z-20 hidden items-center gap-gutter-sm whitespace-nowrap rounded-lg border border-border bg-surface px-gutter-md py-gutter-sm text-on-surface sm:flex',
        className,
      )}
      style={{
        transform: `rotate(${rotate}deg)`,
        boxShadow: '0 18px 40px -10px rgba(14, 14, 15, 0.14)',
      }}
    >
      {children}
    </div>
  );
}
