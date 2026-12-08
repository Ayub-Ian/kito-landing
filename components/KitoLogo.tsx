import Image from 'next/image';

type KitoLogoProps = {
  variant: 'ink' | 'paper';
  className?: string;
  priority?: boolean;
};

export function KitoLogo({ variant, className, priority = false }: KitoLogoProps) {
  return (
    <Image
      src={`/kito-logo-${variant}.svg`}
      alt="Kito"
      width={2275}
      height={786}
      className={className}
      priority={priority}
    />
  );
}
