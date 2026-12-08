import Image from 'next/image';

export type KitoLogoAsset = 'lockup-ink' | 'lockup-paper' | 'wordmark-ink' | 'symbol-ink' | 'symbol-paper';

const assetSizes: Record<KitoLogoAsset, { width: number; height: number }> = {
  'lockup-ink': { width: 3391, height: 786 },
  'lockup-paper': { width: 3391, height: 786 },
  'wordmark-ink': { width: 2275, height: 786 },
  'symbol-ink': { width: 534, height: 534 },
  'symbol-paper': { width: 534, height: 534 },
};

type KitoLogoProps = {
  asset: KitoLogoAsset;
  className?: string;
  priority?: boolean;
};

export function KitoLogo({ asset, className, priority = false }: KitoLogoProps) {
  const { width, height } = assetSizes[asset];
  const isSymbol = asset.startsWith('symbol-');

  return (
    <Image
      src={`/brand/kito-${asset}.svg`}
      alt={isSymbol ? '' : 'Kito'}
      width={width}
      height={height}
      className={className}
      priority={priority}
    />
  );
}
