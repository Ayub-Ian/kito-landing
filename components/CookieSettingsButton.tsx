'use client';

import { openConsentSettings } from '@/lib/consent';

export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      data-cookie-settings
      className="inline-flex min-h-12 items-center text-left font-body text-body-md text-outline hover:text-on-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper md:text-body-sm"
    >
      Cookie settings
    </button>
  );
}
