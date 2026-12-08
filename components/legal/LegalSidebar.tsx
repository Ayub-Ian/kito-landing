'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { LegalDoc, TocItem } from '@/lib/legal';
import { LegalIcon } from './LegalIcon';

type Props = {
  docs: Pick<LegalDoc, 'slug' | 'label' | 'icon'>[];
  current: string;
  toc: TocItem[];
};

// Highlights the section currently in view as the reader scrolls.
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? '');
  const key = ids.join('|');
  useEffect(() => {
    if (!ids.length) return;
    const headings = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    let frame = 0;
    const update = () => {
      frame = 0;
      // the current section is the last heading that has scrolled past the line
      // just under the sticky header; at the very bottom, the last section wins
      const line = 140;
      let current = headings[0]?.id ?? '';
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h.id;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = headings[headings.length - 1]?.id ?? current;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return [active, setActive] as const;
}

export function LegalSidebar({ docs, current, toc }: Props) {
  const router = useRouter();
  const [active, setActive] = useActiveSection(toc.map((t) => t.id));

  return (
    <>
      {/* Phone and tablet: a document picker and a collapsible "On this page" */}
      <div className="flex flex-col gap-gutter-sm lg:hidden">
        <label htmlFor="legal-doc" className="font-label text-label-sm uppercase tracking-wider text-ink-secondary">
          Document
        </label>
        <div className="relative">
          <select
            id="legal-doc"
            value={current}
            onChange={(e) => router.push(`/legal/${e.target.value}`)}
            className="min-h-11 w-full appearance-none rounded-full border border-border bg-surface py-gutter-sm pl-gutter-md pr-10 font-label text-body-reading text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {docs.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-gutter-md top-1/2 h-4 w-4 -translate-y-1/2 text-ink-secondary" strokeWidth={1.75} aria-hidden />
        </div>
        {toc.length > 0 && (
          <details className="group rounded-xl border border-border bg-surface">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-gutter-md py-gutter-sm font-label text-body-md text-ink">
              On this page
              <ChevronDown className="h-4 w-4 text-ink-secondary transition-transform group-open:rotate-180" strokeWidth={1.75} aria-hidden />
            </summary>
            <ol className="border-t border-border px-gutter-md py-gutter-sm">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="flex min-h-11 items-center font-label text-body-md text-ink-secondary hover:text-ink">
                    {t.text}
                  </a>
                </li>
              ))}
            </ol>
          </details>
        )}
      </div>

      {/* Desktop: sticky sidebar with every document, and this document's sections */}
      <nav aria-label="Legal documents" className="hidden lg:flex lg:max-h-[calc(100vh-7rem)] lg:flex-col lg:gap-gutter-xl lg:overflow-y-auto lg:pb-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-wider text-ink-secondary">Legal</span>
          <ul className="flex flex-col gap-1">
            {docs.map((d) => {
              const isCurrent = d.slug === current;
              return (
                <li key={d.slug}>
                  <Link
                    href={`/legal/${d.slug}`}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={
                      'flex items-center gap-gutter-sm rounded-full px-gutter-md py-gutter-sm font-label text-label-md transition-colors duration-state-change ' +
                      (isCurrent ? 'bg-primary-container text-on-primary-container' : 'text-ink-secondary hover:bg-surface hover:text-ink')
                    }
                  >
                    <LegalIcon name={d.icon} className={'h-4 w-4 shrink-0 ' + (isCurrent ? 'text-primary' : '')} />
                    {d.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {toc.length > 0 && (
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-wider text-ink-secondary">On this page</span>
            <ol className="flex flex-col border-l border-border">
              {toc.map((t, i) => {
                const isActive = t.id === active;
                return (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      onClick={() => setActive(t.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={
                        '-ml-px block border-l-2 py-gutter-xs pl-gutter-md font-label text-label-md transition-colors duration-state-change ' +
                        (isActive ? 'border-primary font-semibold text-primary' : 'border-transparent text-ink-secondary hover:text-ink')
                      }
                    >
                      <span className="mr-1.5 tabular-nums text-ink-muted">{i + 1}</span>
                      {t.text}
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </nav>
    </>
  );
}
