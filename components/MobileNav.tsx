'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { NavLink } from '@/lib/site';

export function MobileNav({ links }: { links: readonly NavLink[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface text-ink transition-colors duration-state-change hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
      >
        {isOpen ? (
          <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        ) : (
          <Menu aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
        )}
      </button>

      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-paper px-5 pb-gutter-lg pt-gutter-sm sm:px-6"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className="flex min-h-12 items-center py-gutter-sm font-label text-label-lg text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            data-analytics-event="pilot_click"
            onClick={closeMenu}
            className="mt-gutter-md inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-gutter-lg py-gutter-md font-label text-label-lg text-on-ink transition-colors duration-state-change hover:bg-ink-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          >
            Start a free 30-day pilot
          </Link>
        </nav>
      )}
    </div>
  );
}
