import Link from 'next/link';
import { Button } from '@/components/Button';
import { KitoLogo } from '@/components/KitoLogo';
import { MobileNav } from '@/components/MobileNav';
import { primaryNav } from '@/lib/site';

export function Header() {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-paper">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-gutter-lg px-5 sm:px-6 md:h-auto md:py-gutter-md lg:px-8">
        <Link
          href="/"
          aria-label="Kito home"
          className="inline-flex min-h-12 shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
        >
          <KitoLogo asset="wordmark-ink" priority className="h-[26px] w-auto" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-gutter-xl md:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-label text-label-md text-ink-secondary transition-colors duration-state-change hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-md">
          <div className="hidden md:block">
            <Button href="/contact" size="sm" analyticsEvent="pilot_click">
              Start a free 30-day pilot
            </Button>
          </div>
          <MobileNav links={primaryNav} />
        </div>
      </div>
    </header>
  );
}
