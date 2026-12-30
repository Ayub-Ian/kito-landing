import { Button } from '@/components/Button';
import { KitoLogo } from '@/components/KitoLogo';
import { getWhatsAppUrl } from '@/lib/site';

export function ClosingBand() {
  const whatsappUrl = getWhatsAppUrl();
  return (
    <section id="talk-to-us" className="relative w-full overflow-hidden bg-ink py-16 text-on-ink md:py-20 lg:py-section-xl">
      <KitoLogo
        asset="symbol-paper"
        className="pointer-events-none absolute -right-32 top-1/2 h-[420px] w-[420px] -translate-y-1/2 select-none opacity-[0.04] lg:-right-48 lg:h-[640px] lg:w-[640px]"
      />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start gap-gutter-xl px-5 sm:px-6 lg:px-8">
        <h2 className="max-w-3xl font-display text-display-lg-mobile text-balance text-on-ink md:text-display-lg">
          Ready to make every payment count?
        </h2>

        <div className="flex w-full flex-col gap-gutter-md sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          <Button href="/contact" variant="primary-inverse" analyticsEvent="pilot_click" className="w-full sm:w-auto">
            Start a free 30-day pilot
          </Button>
          {whatsappUrl && (
            <Button href={whatsappUrl} variant="secondary-dark" external analyticsEvent="whatsapp_click" className="w-full sm:w-auto">
              Chat on WhatsApp
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
