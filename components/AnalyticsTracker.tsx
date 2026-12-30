'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

export function AnalyticsTracker() {
  useEffect(() => {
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

    document.addEventListener('click', onClick, true);
    document.addEventListener('toggle', onToggle, true);
    document.addEventListener('submit', onSubmit, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('toggle', onToggle, true);
      document.removeEventListener('submit', onSubmit, true);
    };
  }, []);

  return null;
}
