import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type CardProps = {
  as?: 'article' | 'div';
  className?: string;
  children: ReactNode;
};

export function Card({ as: Tag = 'article', className, children }: CardProps) {
  return (
    <Tag
      className={cn(
        'flex h-full flex-col justify-between gap-gutter-lg rounded-xl border border-border bg-surface p-gutter-xl text-on-surface',
        className,
      )}
    >
      {children}
    </Tag>
  );
}
