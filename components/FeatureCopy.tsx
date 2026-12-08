import type { LucideIcon } from 'lucide-react';
import { IconCircle } from '@/components/IconCircle';

type FeatureCopyProps = {
  icon: LucideIcon;
  title: string;
  body: string;
  headingClassName?: string;
};

export function FeatureCopy({
  icon,
  title,
  body,
  headingClassName = 'font-headline text-title-md text-ink',
}: FeatureCopyProps) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <div className="flex items-center gap-gutter-md">
        <IconCircle icon={icon} />
        <h3 className={headingClassName}>{title}</h3>
      </div>
      <p className="font-body text-body-md text-pretty text-ink-secondary">{body}</p>
    </div>
  );
}
