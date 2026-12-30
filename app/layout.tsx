import type { Metadata, Viewport } from 'next';
import { Inter, Unbounded } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import { siteConfig } from '@/lib/site';
import './globals.css';

const unbounded = Unbounded({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-unbounded',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const title = siteConfig.title;
const description = siteConfig.description;
const siteUrl = siteConfig.url ? new URL(siteConfig.url) : undefined;
const ogImage = siteUrl ? new URL(siteConfig.ogImagePath, siteUrl).toString() : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: title,
    template: '%s · Kito',
  },
  description,
  applicationName: siteConfig.name,
  other: {
    'apple-mobile-web-app-title': 'Kito',
  },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    locale: 'en_KE',
    title,
    description,
    url: siteUrl?.toString(),
    images: ogImage ? [{ url: ogImage, width: 1200, height: 630, alt: 'Kito: pay at the table' }] : [],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ogImage ? [ogImage] : [],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F6F4EF',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${unbounded.variable} ${inter.variable} scroll-smooth bg-paper`}>
      <body className="flex min-h-screen flex-col bg-paper font-body text-on-paper antialiased selection:bg-surface-subtle selection:text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-gutter-md focus:top-gutter-md focus:z-50 focus:rounded-full focus:bg-ink focus:px-gutter-md focus:py-gutter-sm focus:text-on-ink"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        {siteConfig.analyticsToken && (
          <>
            <AnalyticsTracker />
            <script
              defer
              src="https://static.cloudflareinsights.com/beacon.min.js"
              data-cf-beacon={JSON.stringify({ token: siteConfig.analyticsToken })}
            />
          </>
        )}
      </body>
    </html>
  );
}
