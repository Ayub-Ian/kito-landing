export const siteConfig = {
  name: 'Kito',
  companyName: 'Ironbloom Technology',
  location: 'Nairobi',
  url: 'https://usekito.app' as string,
  title: 'Kito | Pay at the table',
  description:
    'Guests scan, split and pay their live bill with M-Pesa, card or stablecoins. Every payment posts back to your POS.',
  ogImagePath: '/og-image.png',
  whatsappNumber: '254727898638' as string,
  whatsappMessage: "Hi, I'm from [venue] and I'd like to try Kito.",
  // TODO: Set the booking link, if available.
  bookingUrl: '' as string,
  // TODO: Set the Cloudflare Web Analytics token and enable Zaraz in Cloudflare.
  analyticsToken: '' as string,
  emails: {
    hello: 'hello@usekito.app' as string,
    support: 'support@usekito.app' as string,
    abuse: 'abuse@usekito.app' as string,
    privacy: 'privacy@usekito.app' as string,
  },
} as const;

export type NavLink = { href: string; label: string };

export const primaryNav: readonly NavLink[] = [
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#for-venues', label: 'For venues' },
];

export function getWhatsAppUrl(): string | null {
  if (!siteConfig.whatsappNumber) return null;
  const text = encodeURIComponent(siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
