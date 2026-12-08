import { Bed, Utensils, Wine } from 'lucide-react';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { IconCircle } from '@/components/IconCircle';
import { SectionHeading } from '@/components/SectionHeading';

const venueTypes = [
  {
    icon: Utensils,
    title: 'Restaurants',
    body: 'Turn tables faster during busy lunch and dinner service without rushing your guests.',
  },
  {
    icon: Wine,
    title: 'Bars & lounges',
    body: 'Let groups settle rounds and close tabs from their booth at peak hours.',
  },
  {
    icon: Bed,
    title: 'Hotels',
    body: 'Give dining, poolside, and terrace guests a seamless checkout anywhere on property.',
  },
];

export function VenueTypes() {
  return (
    <section className="border-t border-border py-16 md:py-20 lg:py-section-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-5 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Venues" description="Kito fits the pace of every kind of venue.">
          Fast and casual, or fine and formal.
        </SectionHeading>

        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
          {venueTypes.map((venue, index) => (
            <Card
              key={venue.title}
              className={index === venueTypes.length - 1 ? 'md:col-span-2 lg:col-span-1' : undefined}
            >
              <div className="flex flex-col gap-gutter-md">
                <IconCircle icon={venue.icon} />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-card-title text-ink">{venue.title}</h3>
                  <p className="font-body text-body-md text-pretty text-ink-secondary">{venue.body}</p>
                </div>
              </div>
              <footer>
                <Button href="/contact" variant="text-link">
                  Talk to us
                </Button>
              </footer>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
