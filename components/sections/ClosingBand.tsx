import { Button } from '@/components/Button';
import { getWhatsAppUrl, siteConfig } from '@/lib/site';

export function ClosingBand() {
  return (
    <section id="talk-to-us" className="w-full bg-ink py-16 text-on-ink md:py-20 lg:py-section-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-gutter-xl px-5 sm:px-6 lg:px-8">
        <h2 className="max-w-3xl font-display text-display-lg-mobile text-balance text-on-ink md:text-display-lg">
          Ready to make every payment count?
        </h2>

        <div className="flex w-full flex-col gap-gutter-md sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          <Button href={siteConfig.bookingUrl} external variant="primary-inverse" className="w-full sm:w-auto">
            Book a demo
          </Button>
          <Button href={getWhatsAppUrl()} variant="secondary-dark" external className="w-full sm:w-auto">
            Chat on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
