import { siteConfig } from '@/lib/site';
import { getConsent } from '@/lib/consent';

export type AnalyticsEvent = 'pilot_click' | 'whatsapp_click' | 'form_submit' | 'faq_open';

declare global {
  interface Window {
    zaraz?: {
      track: (event: AnalyticsEvent) => Promise<unknown>;
    };
  }
}

let warnedMissingZaraz = false;

export function trackEvent(event: AnalyticsEvent) {
  if (!siteConfig.analyticsToken || typeof window === 'undefined' || !getConsent()?.analytics) return;
  if (!window.zaraz) {
    if (!warnedMissingZaraz) {
      console.warn('Cloudflare Zaraz is unavailable; analytics events cannot be sent.');
      warnedMissingZaraz = true;
    }
    return;
  }
  void window.zaraz.track(event).catch((error: unknown) => {
    console.error('Cloudflare Zaraz could not send an analytics event.', error);
  });
}
