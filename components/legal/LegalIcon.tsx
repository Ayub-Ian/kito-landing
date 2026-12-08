import { Check, Cookie, Database, FileText, type LucideIcon, Receipt, Shield, Store, User } from 'lucide-react';
import type { LegalIconName } from '@/lib/legal';

const icons: Record<LegalIconName, LucideIcon> = {
  shield: Shield,
  cookie: Cookie,
  user: User,
  store: Store,
  check: Check,
  receipt: Receipt,
  database: Database,
  file: FileText,
};

type LegalIconProps = {
  name: LegalIconName;
  className?: string;
};

export function LegalIcon({ name, className }: LegalIconProps) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} strokeWidth={1.75} />;
}
