import Image from 'next/image';

export type KitoLogoAsset = 'wordmark-ink' | 'wordmark-paper' | 'symbol-ink' | 'symbol-paper';

const assetSizes: Record<KitoLogoAsset, { width: number; height: number }> = {
  'wordmark-ink': { width: 2275, height: 786 },
  'wordmark-paper': { width: 2275, height: 786 },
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
