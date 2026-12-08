import { Calendar, Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { FeatureCopy } from '@/components/FeatureCopy';
import { getWhatsAppUrl, siteConfig } from '@/lib/site';

export function ContactChannels() {
  return (
    <section className="pb-section-lg md:pb-section-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-gutter-lg px-gutter-lg md:grid-cols-3 md:px-gutter-xl">
        <div id="whatsapp-band" className="scroll-mt-24">
          <Card className="h-full">
            <FeatureCopy
              icon={MessageCircle}
              title="WhatsApp"
              body="The fastest way to reach us with quick questions about setup and your venue."
            />
            <Button href={getWhatsAppUrl()} variant="secondary" external className="w-fit">
              Chat on WhatsApp
            </Button>
          </Card>
        </div>

        <Card>
          <FeatureCopy
            icon={Calendar}
            title="Book a demo"
            body="Pick a time to walk through Kito with our team, from setup to your first settled bill."
          />
          <Button href={siteConfig.bookingUrl} external className="w-fit">
            Book a demo
          </Button>
        </Card>

        <Card>
          <FeatureCopy
            icon={Mail}
            title="Email"
            body="Write to us for sales and partnerships, or reach support if your venue is already live."
          />
          <div className="flex flex-col gap-gutter-xs font-body text-body-md text-ink">
            <a href={`mailto:${siteConfig.emails.hello}`} className="text-primary underline-offset-4 hover:underline">
              {siteConfig.emails.hello}
            </a>
            <a href={`mailto:${siteConfig.emails.support}`} className="text-primary underline-offset-4 hover:underline">
              {siteConfig.emails.support}
            </a>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, '')}`} className="text-ink-secondary underline-offset-4 hover:underline">
              {siteConfig.phone}
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
}
