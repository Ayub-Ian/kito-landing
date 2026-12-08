import { MapPin } from 'lucide-react';
import Link from 'next/link';
import { KitoLogo } from '@/components/KitoLogo';
import { type LegalPage, getWhatsAppUrl, legalPages, siteConfig } from '@/lib/site';

type FooterLink = { href: string; label: string };
type FooterGroup = { label: string; links: readonly FooterLink[] };

const linkClasses =
  'font-body text-body-sm text-outline transition-colors duration-state-change hover:text-on-ink';

function FooterLinkItem({ href, label }: FooterLink) {
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={linkClasses}>
        {label}
      </Link>
    );
  }

  const isWebLink = href.startsWith('https://');
  return (
    <a
      href={href}
      className={linkClasses}
      target={isWebLink ? '_blank' : undefined}
      rel={isWebLink ? 'noopener noreferrer' : undefined}
    >
      {label}
    </a>
  );
}

function buildLegalLinks(pages: readonly LegalPage[]): FooterLink[] {
  return [{ href: '/legal/privacy', label: 'Privacy' }, ...pages];
}

export function Footer() {
  const year = new Date().getFullYear();

  const groups: FooterGroup[] = [
    {
      label: 'Product',
      links: [
        { href: '/#how-it-works', label: 'How it works' },
        { href: '/#for-venues', label: 'For venues' },
        { href: '/', label: 'Food & beverage' },
      ],
    },
    {
      label: 'Company',
      links: [
        { href: '/', label: 'About' },
        { href: '/contact', label: 'Contact' },
      ],
    },
    { label: 'Legal', links: buildLegalLinks(legalPages) },
    {
      label: 'Talk to us',
      links: [
        { href: getWhatsAppUrl(), label: 'Chat on WhatsApp' },
        { href: `mailto:${siteConfig.emails.hello}`, label: 'Email us' },
      ],
    },
  ];

  return (
    <footer className="w-full border-t border-ink-border bg-ink py-section-md text-on-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-gutter-lg md:px-gutter-xl">
        <Link href="/" aria-label="Kito home" className="inline-flex shrink-0 items-center">
          <KitoLogo variant="paper" className="h-6 w-auto" />
        </Link>

        <div className="grid grid-cols-2 gap-gutter-xl md:grid-cols-4">
          {groups.map((group) => (
            <nav key={group.label} aria-label={group.label} className="flex flex-col gap-gutter-sm">
              <span className="mb-gutter-xs font-label text-label-sm uppercase tracking-wider text-on-ink">
                {group.label}
              </span>
              {group.links.map((link) => (
                <FooterLinkItem key={link.label} href={link.href} label={link.label} />
              ))}
            </nav>
          ))}
        </div>

        <div className="flex flex-col justify-between gap-gutter-md border-t border-ink-border pt-gutter-lg sm:flex-row sm:items-center">
          <div className="flex items-center gap-gutter-sm">
            <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-on-ink" strokeWidth={1.75} />
            <p className="font-body text-body-sm text-outline">
              {`Kito is a product of ${siteConfig.companyName} · ${siteConfig.location}`}
            </p>
          </div>
          <p className="font-body text-body-sm text-outline">{`© ${year} Kito`}</p>
        </div>
      </div>
    </footer>
  );
}
