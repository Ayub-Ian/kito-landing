'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  CONSENT_CHANGED,
  CONSENT_KEY,
  getConsent,
  OPEN_CONSENT_SETTINGS,
  openConsentSettings,
  setConsent,
} from '@/lib/consent';

const buttonClass = 'min-h-11 rounded-full bg-ink px-3 font-body text-[13px] font-semibold text-paper hover:bg-ink-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink';

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [error, setError] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function syncConsent() {
      setShowBanner(getConsent() === null);
    }

    function onStorage(event: StorageEvent) {
      if (event.key === CONSENT_KEY || event.key === null) syncConsent();
    }

    function openSettings() {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setAnalytics(getConsent()?.analytics ?? false);
      setError(false);
      dialog.showModal();
    }

    syncConsent();
    window.addEventListener(CONSENT_CHANGED, syncConsent);
    window.addEventListener('storage', onStorage);
    window.addEventListener(OPEN_CONSENT_SETTINGS, openSettings);
    return () => {
      window.removeEventListener(CONSENT_CHANGED, syncConsent);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(OPEN_CONSENT_SETTINGS, openSettings);
    };
  }, []);

  function save(allowed: boolean) {
    if (!setConsent(allowed)) {
      setShowBanner(true);
      setError(true);
      return;
    }
    setError(false);
    if (openerRef.current?.closest('[aria-label="Cookie consent"]')) openerRef.current = null;
    dialogRef.current?.close();
  }

  function restoreFocus() {
    const opener = openerRef.current;
    if (opener?.isConnected) opener.focus();
    else document.querySelector<HTMLElement>('[data-cookie-settings]')?.focus({ preventScroll: true });
    openerRef.current = null;
  }

  return (
    <>
      {showBanner && (
        <section
          role="region"
          aria-label="Cookie consent"
          className="consent-fade fixed inset-x-0 bottom-0 z-50 border-t border-ink bg-paper px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 font-body text-ink shadow-lg"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <p className="text-[13px] leading-[18px]">
              We use a few cookies to keep this site working and, with your permission, to see how it&apos;s used. No ads, no selling your data.{' '}
              <Link href="/legal/cookies/" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-2">Cookie policy</Link>
            </p>
            <div className="flex shrink-0 gap-2">
              <button type="button" className={`${buttonClass} flex-1 whitespace-nowrap sm:flex-none`} onClick={() => save(true)}>
                Accept all
              </button>
              <button type="button" className={`${buttonClass} flex-1 whitespace-nowrap sm:flex-none`} onClick={() => save(false)}>
                Necessary only
              </button>
              <button
                type="button"
                className="min-h-11 rounded-full px-3 font-body text-[13px] font-semibold underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                onClick={openConsentSettings}
              >
                Settings
              </button>
            </div>
          </div>
          {error && !dialogRef.current?.open && (
            <p role="alert" className="mx-auto mt-1 max-w-7xl text-[13px]">
              Your choice could not be saved. Please allow browser storage and try again.
            </p>
          )}
        </section>
      )}

      <dialog
        ref={dialogRef}
        aria-labelledby="cookie-settings-title"
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            dialogRef.current?.close();
          }
        }}
        onClose={restoreFocus}
        className="consent-fade fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-xl border border-ink bg-paper p-5 font-body text-ink shadow-xl backdrop:bg-transparent"
      >
        <h2 id="cookie-settings-title" className="text-lg font-semibold">Cookie settings</h2>
        <p className="mt-2 text-sm leading-5">Choose whether to allow analytics. Necessary storage is always on.</p>
        <div className="mt-4 flex flex-col gap-2">
          <label className="flex min-h-11 items-center gap-3">
            <input type="checkbox" checked disabled className="h-5 w-5 accent-ink" />
            <span>Necessary <span className="text-sm text-ink-secondary">(always on)</span></span>
          </label>
          <label className="flex min-h-11 items-center gap-3">
            <input type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} className="h-5 w-5 accent-ink" />
            <span>Analytics</span>
          </label>
        </div>
        {error && (
          <p role="alert" className="mt-2 text-sm">Your choice could not be saved. Please allow browser storage and try again.</p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className={buttonClass} onClick={() => save(analytics)}>Save choices</button>
          <button type="button" className="min-h-11 rounded-full border border-ink px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink" onClick={() => dialogRef.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
