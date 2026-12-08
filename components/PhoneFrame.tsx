import type { ReactNode } from 'react';

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="rounded-[44px] border border-ink-border bg-ink p-gutter-sm"
      style={{ boxShadow: '0 36px 72px -16px rgba(14, 14, 15, 0.24)' }}
    >
      <div className="flex flex-col gap-gutter-md rounded-[36px] bg-surface p-gutter-lg">
        <div className="flex justify-center pb-gutter-xs" aria-hidden="true">
          <div className="h-5 w-20 rounded-full bg-ink" />
        </div>
        {children}
        <div className="flex justify-center pt-gutter-xs" aria-hidden="true">
          <div className="h-1 w-28 rounded-full bg-border" />
        </div>
      </div>
    </div>
  );
}
