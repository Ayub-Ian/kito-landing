import { Children, type ReactNode } from 'react';

export function StepCarousel({ children }: { children: ReactNode }) {
  const steps = Children.toArray(children);

  return (
    <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-2 lg:grid-cols-3">
      {steps.map((step, index) => (
        <div key={index} className={index === steps.length - 1 ? 'md:col-span-2 lg:col-span-1' : undefined}>
          {step}
        </div>
      ))}
    </div>
  );
}
