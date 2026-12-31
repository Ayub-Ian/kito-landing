'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';
import { CONSENT_CHANGED, CONSENT_KEY, getConsent } from '@/lib/consent';
import { siteConfig } from '@/lib/site';

export function AnalyticsTracker() {
  useEffect(() => {
    let loaded = false;

    function syncAnalytics() {
      if (!siteConfig.analyticsToken) return;
      if (!getConsent()?.analytics) {
        if (loaded) window.location.reload();
        return;
      }
      if (loaded) return;
      if (document.getElementById('kito-analytics-beacon')) {
        loaded = true;
        return;
      }

      const script = document.createElement('script');
      script.id = 'kito-analytics-beacon';
      script.defer = true;
      script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      script.dataset.cfBeacon = JSON.stringify({ token: siteConfig.analyticsToken });
      script.onerror = () => console.error('Cloudflare Web Analytics could not be loaded.');
      document.head.appendChild(script);
      loaded = true;
    }

    function onStorage(event: StorageEvent) {
      if (event.key === CONSENT_KEY || event.key === null) syncAnalytics();
    }

    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest('a[data-analytics-event]');
      const name = link?.getAttribute('data-analytics-event');
      if (name === 'pilot_click' || name === 'whatsapp_click') trackEvent(name);
    }

    function onToggle(event: Event) {
      if (event.target instanceof HTMLDetailsElement && event.target.open &&
          event.target.dataset.analyticsEvent === 'faq_open') {
        trackEvent('faq_open');
      }
    }

    function onSubmit(event: Event) {
      if (event.target instanceof HTMLFormElement && event.target.dataset.analyticsEvent === 'form_submit') {
        trackEvent('form_submit');
      }
    }

    syncAnalytics();
    window.addEventListener(CONSENT_CHANGED, syncAnalytics);
    window.addEventListener('storage', onStorage);
    document.addEventListener('click', onClick, true);
    document.addEventListener('toggle', onToggle, true);
    document.addEventListener('submit', onSubmit, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('toggle', onToggle, true);
      document.removeEventListener('submit', onSubmit, true);
      window.removeEventListener(CONSENT_CHANGED, syncAnalytics);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  return null;
}
