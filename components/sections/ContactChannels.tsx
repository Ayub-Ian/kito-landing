import { ArrowRight, Mail, Receipt, ShieldAlert, Store, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card } from '@/components/Card';
import { IconCircle } from '@/components/IconCircle';
import { getWhatsAppUrl, siteConfig } from '@/lib/site';

const contactLinkClasses =
  'inline-flex min-h-12 min-w-0 items-center break-all font-title text-title-md text-ink tabular-nums transition-colors duration-state-change hover:underline underline-offset-4';

const actionLinkClasses =
  'inline-flex min-h-12 items-center gap-gutter-xs font-label text-label-md text-ink transition-colors duration-state-change hover:underline underline-offset-4';

function ChannelCard({ icon, title, body, children }: {
  icon: LucideIcon;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <Card>
      <div className="flex flex-col gap-gutter-md">
        <IconCircle icon={icon} />
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-title text-card-title text-ink">{title}</h2>
          <p className="font-body text-body-md text-pretty text-ink-secondary">{body}</p>
        </div>
      </div>
      <div className="flex flex-col items-start gap-gutter-sm border-t border-border pt-gutter-md sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        {children}
      </div>
    </Card>
  );
}

function EmailLink({ email }: { email: string }) {
  return email ? (
    <a href={`mailto:${email}`} className={contactLinkClasses}>{email}</a>
  ) : (
    <span className="font-body text-body-md text-ink-secondary">Contact details are being updated.</span>
  );
}

export function ContactChannels() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section className="border-t border-border py-16 md:py-20 lg:py-section-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-gutter-lg px-5 sm:px-6 md:grid-cols-2 lg:px-8">
        <ChannelCard icon={Store} title="For venues" body="Bring Kito to your restaurant, bar or hotel.">
          {whatsappUrl ? (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" data-analytics-event="whatsapp_click" className={contactLinkClasses}>
              +{siteConfig.whatsappNumber}
            </a>
          ) : (
            <span className="font-body text-body-md text-ink-secondary">WhatsApp details are being updated.</span>
          )}
          {siteConfig.bookingUrl && (
            <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className={actionLinkClasses}>
              Book a demo <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </a>
          )}
        </ChannelCard>

        <ChannelCard
          icon={Receipt}
          title="Help with a payment"
          body="Paid at a Kito table and something went wrong? Send us your table number and payment reference."
        >
          <EmailLink email={siteConfig.emails.support} />
          {siteConfig.emails.support && (
            <a href={`mailto:${siteConfig.emails.support}`} className={actionLinkClasses}>
              Message support <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </a>
          )}
        </ChannelCard>

        <ChannelCard icon={ShieldAlert} title="Report fraud" body="Suspicious payment or a fake Kito QR code? Let us know.">
          <EmailLink email={siteConfig.emails.abuse} />
        </ChannelCard>

        <ChannelCard icon={Mail} title="Everything else" body="Partnerships, press and privacy.">
          <EmailLink email={siteConfig.emails.hello} />
          {siteConfig.emails.privacy && (
            <a href={`mailto:${siteConfig.emails.privacy}`} className={actionLinkClasses}>
              Privacy enquiries <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </a>
          )}
        </ChannelCard>
      </div>
    </section>
  );
}
