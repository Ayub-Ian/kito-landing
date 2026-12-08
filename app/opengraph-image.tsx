import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'Kito';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const wordmark = await readFile(path.join(process.cwd(), 'public/brand/kito-wordmark-ink.svg'));
  const wordmarkSrc = `data:image/svg+xml;base64,${wordmark.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F6F4EF',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={wordmarkSrc} width={520} height={180} alt="Kito" />
      </div>
    ),
    size,
  );
}
