export const siteConfig = {
  name: 'Kito',
  companyName: 'Ironbloom Technology',
  location: 'Nairobi',
  url: 'https://kito.example.com',
  description:
    'Kito is pay-at-the-table for restaurants, bars and hotels in Kenya. Guests split and pay from their phone while your point-of-sale stays in sync.',
  phone: '+254 700 000 000',
  whatsappNumber: '254700000000',
  whatsappMessage: 'Hi Kito, I would like to learn how pay-at-the-table works for my venue.',
  bookingUrl: 'https://example.com/book-a-demo',
  emails: {
    hello: 'hello@example.com',
    support: 'support@example.com',
    abuse: 'abuse@example.com',
    privacy: 'privacy@example.com',
  },
} as const;

export type NavLink = { href: string; label: string };

export const primaryNav: readonly NavLink[] = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#for-venues', label: 'For venues' },
];

export type LegalPage = { label: string; href: string };

// Policies shown in the footer beyond Privacy. Add an entry as each policy is published.
export const legalPages: readonly LegalPage[] = [];

export function getWhatsAppUrl(): string {
  const text = encodeURIComponent(siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export function getWhatsAppNumberUrl(): string {
  return `https://wa.me/${siteConfig.whatsappNumber}`;
}
