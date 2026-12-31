export const CONSENT_KEY = 'kito-consent';
export const CONSENT_CHANGED = 'kito-consent-changed';
export const OPEN_CONSENT_SETTINGS = 'kito-open-consent-settings';

export type Consent = {
  version: 1;
  necessary: true;
  analytics: boolean;
  updatedAt: string;
};

let storageUnavailable = false;

export function getConsent(): Consent | null {
  if (typeof window === 'undefined' || storageUnavailable) return null;

  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (!stored) return null;
    let consent: unknown;
    try {
      consent = JSON.parse(stored);
    } catch {
      return null;
    }
    if (
      typeof consent !== 'object' || consent === null ||
      !('version' in consent) || consent.version !== 1 ||
      !('necessary' in consent) || consent.necessary !== true ||
      !('analytics' in consent) || typeof consent.analytics !== 'boolean' ||
      !('updatedAt' in consent) || typeof consent.updatedAt !== 'string' ||
      Number.isNaN(Date.parse(consent.updatedAt))
    ) return null;

    window.localStorage.setItem(CONSENT_KEY, stored);
    return {
      version: 1,
      necessary: true,
      analytics: consent.analytics,
      updatedAt: consent.updatedAt,
    };
  } catch {
    storageUnavailable = true;
    return null;
  }
}

export function setConsent(analytics: boolean): boolean {
  if (typeof window === 'undefined') return false;

  const consent: Consent = {
    version: 1,
    necessary: true,
    analytics,
    updatedAt: new Date().toISOString(),
  };
  storageUnavailable = false;
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    const saved = getConsent();
    if (!saved || saved.analytics !== analytics || saved.updatedAt !== consent.updatedAt) {
      storageUnavailable = true;
      window.dispatchEvent(new Event(CONSENT_CHANGED));
      return false;
    }
  } catch {
    storageUnavailable = true;
    window.dispatchEvent(new Event(CONSENT_CHANGED));
    return false;
  }

  window.dispatchEvent(new Event(CONSENT_CHANGED));
  return true;
}

export function openConsentSettings(): void {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(OPEN_CONSENT_SETTINGS));
}
