import { ArrowRight, Mail, Receipt, ShieldAlert, Store, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card } from '@/components/Card';
import { IconCircle } from '@/components/IconCircle';
import { getWhatsAppNumberUrl, siteConfig } from '@/lib/site';

const contactLinkClasses =
  'font-title text-title-md text-ink tabular-nums transition-colors duration-state-change hover:text-primary';

const actionLinkClasses =
  'inline-flex items-center gap-gutter-xs font-label text-label-md text-primary transition-opacity duration-state-change hover:opacity-80';

type ChannelCardProps = {
  icon: LucideIcon;
  title: string;
  body: string;
  children: ReactNode;
};

function ChannelCard({ icon, title, body, children }: ChannelCardProps) {
  return (
    <Card>
      <div className="flex flex-col gap-gutter-md">
        <IconCircle icon={icon} />
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-sm text-ink">{title}</h2>
          <p className="font-body text-body-md text-pretty text-ink-secondary">{body}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-border pt-gutter-md">
        {children}
      </div>
    </Card>
  );
}

export function ContactChannels() {
  return (
    <section className="border-t border-border py-section-lg md:py-section-xl">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-gutter-lg px-gutter-lg md:grid-cols-2 md:px-gutter-xl">
        <ChannelCard
          icon={Store}
          title="For venues"
          body="Bring Kito to your restaurant, bar or hotel."
        >
          <a href={getWhatsAppNumberUrl()} target="_blank" rel="noopener noreferrer" className={contactLinkClasses}>
            {siteConfig.phone}
          </a>
          <a href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer" className={actionLinkClasses}>
            Book a demo
            <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </ChannelCard>

        <ChannelCard
          icon={Receipt}
          title="Help with a payment"
          body="Paid at a Kito table and something went wrong? Send us your table number and M-Pesa or card reference."
        >
          <a href={`mailto:${siteConfig.emails.support}`} className={contactLinkClasses}>
            {siteConfig.emails.support}
          </a>
          <a href={`mailto:${siteConfig.emails.support}`} className={actionLinkClasses}>
            Message support
            <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
          </a>
        </ChannelCard>

        <ChannelCard
          icon={ShieldAlert}
          title="Report fraud"
          body="Suspicious payment or a fake Kito QR code? Every report is investigated."
        >
          <a href={`mailto:${siteConfig.emails.abuse}`} className={contactLinkClasses}>
            {siteConfig.emails.abuse}
          </a>
        </ChannelCard>

        <ChannelCard icon={Mail} title="Everything else" body="Partnerships, press and privacy.">
          <a href={`mailto:${siteConfig.emails.hello}`} className={contactLinkClasses}>
            {siteConfig.emails.hello}
          </a>
        </ChannelCard>
      </div>
    </section>
  );
}
