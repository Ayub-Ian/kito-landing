import { Calendar, MessageCircle } from 'lucide-react';
import { Button } from '@/components/Button';
import { getWhatsAppUrl, siteConfig } from '@/lib/site';

export function WhatsAppBand() {
  return (
    <section id="whatsapp-band" className="w-full scroll-mt-24 bg-ink py-section-xl text-on-ink">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-gutter-xl px-gutter-lg md:px-gutter-xl lg:grid-cols-12">
        <div className="flex flex-col items-start gap-gutter-xl lg:col-span-8">
          <h2 className="max-w-3xl font-display text-display-lg-mobile text-balance text-on-ink md:text-display-lg">
            Fastest reply? Message us on WhatsApp.
          </h2>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <Button href={getWhatsAppUrl()} external>
              <MessageCircle aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              Chat on WhatsApp
            </Button>
            <Button href={siteConfig.bookingUrl} external variant="secondary-dark">
              <Calendar aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
              Book a demo
            </Button>
          </div>
        </div>

        <div className="flex lg:col-span-4 lg:justify-end">
          <div className="flex w-full max-w-sm flex-col gap-gutter-sm rounded-xl border border-ink-border p-gutter-xl">
            <div className="flex items-center gap-gutter-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
              <span className="font-label text-label-sm uppercase tracking-wider text-outline">Response time</span>
            </div>
            <p className="font-body text-body-lg text-pretty text-on-ink">
              Typically replies within an hour · Mon–Sat, Nairobi time
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
