import type { ReactNode } from 'react';
import { PhoneFrame } from '@/components/PhoneFrame';
import { cn } from '@/lib/utils';

const kitoMarkPath = 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 15.6L6.4 12 12 6.4 17.6 12 12 17.6z';

function BrandMotif() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 640"
      fill="currentColor"
      className="pointer-events-none absolute -right-32 top-6 hidden h-[420px] w-[420px] select-none text-border md:block lg:-right-44 lg:h-[620px] lg:w-[620px]"
    >
      <path
        fillRule="evenodd"
        d="M320 18C153.2 18 18 153.2 18 320s135.2 302 302 302 302-135.2 302-302S486.8 18 320 18zm0 472.8L149.2 320 320 149.2 490.8 320 320 490.8z"
      />
    </svg>
  );
}

type ChatMessageProps = {
  variant: 'incoming' | 'outgoing';
  time: string;
  children: ReactNode;
};

function ChatMessage({ variant, time, children }: ChatMessageProps) {
  const isOutgoing = variant === 'outgoing';

  return (
    <div className={cn('flex max-w-[88%] flex-col gap-gutter-xs', isOutgoing ? 'items-end self-end' : 'items-start')}>
      <div
        className={cn(
          'rounded-lg border border-border px-gutter-md py-gutter-sm',
          isOutgoing ? 'rounded-tr-sm bg-primary-container' : 'rounded-tl-sm bg-surface',
        )}
      >
        <p className={cn('font-body text-body-md text-pretty', isOutgoing ? 'text-on-primary-container' : 'text-ink')}>
          {children}
        </p>
      </div>
      <span className="font-label text-label-sm tabular-nums text-ink-secondary">{time}</span>
    </div>
  );
}

function WhatsAppChatMockup() {
  return (
    <PhoneFrame>
      <div className="flex items-center justify-between border-b border-border pb-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-container">
            <svg aria-hidden="true" className="h-5 w-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d={kitoMarkPath} />
            </svg>
          </span>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-ink">Kito Team</span>
            <span className="inline-flex items-center gap-gutter-xs font-body text-body-sm text-ink-secondary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              WhatsApp · Online
            </span>
          </div>
        </div>
        <span className="font-label text-label-sm tabular-nums text-ink-secondary">Today</span>
      </div>

      <div className="flex flex-col gap-gutter-md rounded-lg border border-border bg-paper p-gutter-md">
        <ChatMessage variant="incoming" time="10:12">
          Hi! I run a restaurant in Westlands. Can Kito work with our POS?
        </ChatMessage>
        <ChatMessage variant="outgoing" time="10:14 · Read">
          Karibu! Yes, let&apos;s set up a quick demo this week.
        </ChatMessage>
      </div>

      <div className="flex items-center justify-between gap-gutter-sm rounded-full border border-border bg-paper px-gutter-md py-gutter-sm">
        <span className="font-body text-body-sm text-ink-secondary">Message Kito on WhatsApp…</span>
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary">
          <svg
            aria-hidden="true"
            className="h-3.5 w-3.5"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2L7 9M14 2l-4.5 12-2.5-5-5-2.5L14 2z" />
          </svg>
        </span>
      </div>
    </PhoneFrame>
  );
}

export function ContactHero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-20 lg:pb-section-xl lg:pt-section-lg">
      <BrandMotif />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col items-start gap-gutter-lg lg:col-span-6">
          <span className="inline-flex items-center gap-gutter-sm rounded-full border border-border bg-surface px-gutter-md py-gutter-xs font-label text-label-sm uppercase tracking-wider text-ink-secondary">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            Contact
          </span>

          <h1 className="font-display text-display-xl-mobile text-balance text-ink md:text-display-xl">Talk to us.</h1>

          <p className="max-w-prose font-body text-title-lg text-pretty text-ink-secondary">
            Pick a channel and you&apos;ll reach the right person. Most messages get a reply the same day.
          </p>
        </div>

        <div className="flex justify-center lg:col-span-6 lg:justify-end">
          <div className="w-full max-w-[360px] lg:max-w-sm">
            <WhatsAppChatMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
