import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'primary-inverse' | 'secondary' | 'secondary-dark' | 'text-link';
type ButtonSize = 'sm' | 'md';

type ButtonProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  className?: string;
  children: ReactNode;
  analyticsEvent?: 'pilot_click' | 'whatsapp_click';
};

const baseClasses =
  'inline-flex min-h-12 items-center justify-center gap-gutter-sm font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-paper';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'rounded-full bg-ink text-on-ink hover:bg-ink-hover focus-visible:ring-ink',
  'primary-inverse':
    'rounded-full bg-paper text-ink hover:bg-surface-subtle focus-visible:ring-on-ink focus-visible:ring-offset-ink',
  secondary:
    'rounded-full border border-border bg-surface text-on-surface hover:bg-surface-subtle focus-visible:ring-ink',
  'secondary-dark':
    'rounded-full border border-ink-border bg-transparent text-on-ink hover:bg-ink-border focus-visible:ring-on-ink focus-visible:ring-offset-ink',
  'text-link':
    'rounded-sm text-ink underline-offset-4 hover:underline focus-visible:ring-ink focus-visible:ring-offset-0',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-gutter-lg py-gutter-sm',
  md: 'px-gutter-lg py-gutter-md',
};

export function Button({ href, variant = 'primary', size = 'md', external = false, className, children, analyticsEvent }: ButtonProps) {
  const isTextLink = variant === 'text-link';
  const classes = cn(
    baseClasses,
    variantClasses[variant],
    isTextLink ? 'gap-gutter-xs' : sizeClasses[size],
    className,
  );
  const content = (
    <>
      {children}
      {isTextLink && <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} data-analytics-event={analyticsEvent}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} data-analytics-event={analyticsEvent}>
      {content}
    </Link>
  );
}
