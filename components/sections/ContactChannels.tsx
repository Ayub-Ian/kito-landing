import { Button } from '@/components/Button';
import { getWhatsAppUrl, siteConfig } from '@/lib/site';

export function ContactChannels() {
  const whatsappUrl = getWhatsAppUrl();
  const hasContact = whatsappUrl || siteConfig.bookingUrl || siteConfig.emails.hello;

  return (
    <section className="border-t border-border py-16 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-gutter-lg px-5 sm:px-6 lg:px-8">
        <h2 className="font-display text-section-title-mobile text-ink md:text-section-title">Start your pilot</h2>
        {hasContact ? (
          <div className="flex w-full flex-col items-start gap-gutter-md sm:w-auto sm:flex-row">
            {whatsappUrl && <Button href={whatsappUrl} external analyticsEvent="whatsapp_click">Chat on WhatsApp</Button>}
            {siteConfig.bookingUrl && <Button href={siteConfig.bookingUrl} external variant="secondary">Book a call</Button>}
            {siteConfig.emails.hello && (
              <Button href={`mailto:${siteConfig.emails.hello}`} external variant="secondary">Email us</Button>
            )}
          </div>
        ) : (
          <p className="max-w-prose font-body text-body-lg text-ink-secondary">
            Contact details are being updated. Please reply to the person who shared Kito with you to start your pilot.
          </p>
        )}
        {siteConfig.emails.support && (
          <p className="font-body text-body-md text-ink-secondary">
            Need help with a payment? Email{' '}
            <a className="text-ink underline" href={`mailto:${siteConfig.emails.support}`}>{siteConfig.emails.support}</a>.
          </p>
        )}
        {siteConfig.emails.abuse && (
          <p className="font-body text-body-md text-ink-secondary">
            Report a suspicious payment or QR code to{' '}
            <a className="text-ink underline" href={`mailto:${siteConfig.emails.abuse}`}>{siteConfig.emails.abuse}</a>.
          </p>
        )}
      </div>
    </section>
  );
}
