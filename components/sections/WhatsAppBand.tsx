import { Calendar, MessageCircle } from 'lucide-react';
import { Button } from '@/components/Button';
import { getWhatsAppUrl, siteConfig } from '@/lib/site';

export function WhatsAppBand() {
  const whatsappUrl = getWhatsAppUrl();
  if (!whatsappUrl && !siteConfig.bookingUrl) return null;

  return (
    <section id="whatsapp-band" className="w-full scroll-mt-24 bg-ink py-16 text-on-ink md:py-20 lg:py-section-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="flex flex-col items-start gap-gutter-xl lg:col-span-8">
          <h2 className="max-w-[640px] font-title text-section-title-mobile text-balance text-on-ink md:text-section-title">
            {whatsappUrl ? 'Message us on WhatsApp.' : 'Talk to the Kito team.'}
          </h2>
          <div className="flex w-full flex-col gap-gutter-md sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            {whatsappUrl && (
              <Button href={whatsappUrl} external variant="primary-inverse" analyticsEvent="whatsapp_click" className="w-full sm:w-auto">
                <MessageCircle aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                Chat on WhatsApp
              </Button>
            )}
            {siteConfig.bookingUrl && (
              <Button href={siteConfig.bookingUrl} external variant="secondary-dark" className="w-full sm:w-auto">
                <Calendar aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
                Book a demo
              </Button>
            )}
          </div>
        </div>

        <div className="flex lg:col-span-4 lg:justify-end">
          <div className="flex w-full max-w-sm flex-col gap-gutter-sm rounded-xl border border-ink-border p-gutter-xl">
            <span className="font-label text-label-sm text-outline">Kito for venues</span>
            <p className="font-body text-body-lg text-pretty text-on-ink">
              Let&apos;s talk about a free 30-day pilot for your venue.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
