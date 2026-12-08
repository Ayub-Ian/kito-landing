import { Button } from '@/components/Button';
import { getWhatsAppUrl, siteConfig } from '@/lib/site';

export function ClosingBand() {
  return (
    <section id="talk-to-us" className="w-full bg-ink py-section-xl text-on-ink">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-gutter-xl px-gutter-lg md:px-gutter-xl">
        <h2 className="max-w-3xl font-display text-display-lg-mobile text-balance text-on-ink md:text-display-lg">
          Ready to make every payment count?
        </h2>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <Button href={siteConfig.bookingUrl} external>
            Book a demo
          </Button>
          <Button href={getWhatsAppUrl()} variant="secondary-dark" external>
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
