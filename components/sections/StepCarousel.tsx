'use client';

import { Children, useState, type ReactNode, type UIEvent } from 'react';
import { cn } from '@/lib/utils';

export function StepCarousel({ children }: { children: ReactNode }) {
  const steps = Children.toArray(children);
  const [activeIndex, setActiveIndex] = useState(0);

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const track = event.currentTarget;
    const [first, second] = Array.from(track.children) as HTMLElement[];
    if (!first) return;

    const stepWidth = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    const index = Math.round(track.scrollLeft / stepWidth);
    setActiveIndex(Math.min(Math.max(index, 0), steps.length - 1));
  }

  return (
    <div className="flex flex-col gap-gutter-md">
      <div
        onScroll={handleScroll}
        tabIndex={0}
        role="region"
        aria-label="Scan, split and pay steps"
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-gutter-md overflow-x-auto px-5 pb-gutter-xs [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3"
      >
        {steps.map((step, index) => (
          <div
            key={index}
            className={cn(
              'flex w-[85vw] shrink-0 snap-start md:w-auto',
              index === steps.length - 1 && 'md:col-span-2 lg:col-span-1',
            )}
          >
            {step}
          </div>
        ))}
      </div>

      <div aria-hidden="true" className="flex justify-center gap-gutter-xs md:hidden">
        {steps.map((_, index) => (
          <span
            key={index}
            className={cn(
              'h-1.5 rounded-full transition-[width] duration-state-change',
              index === activeIndex ? 'w-4 bg-primary' : 'w-1.5 bg-outline',
            )}
          />
        ))}
      </div>
    </div>
  );
}
