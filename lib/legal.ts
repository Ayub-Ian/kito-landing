import fs from 'node:fs';
import path from 'node:path';
import GithubSlugger from 'github-slugger';
import matter from 'gray-matter';

export const LEGAL_ICON_NAMES = ['shield', 'cookie', 'user', 'store', 'check', 'receipt', 'database', 'file'] as const;
export type LegalIconName = (typeof LEGAL_ICON_NAMES)[number];

export type LegalDoc = {
  slug: string;
  title: string;
  label: string;
  description: string;
  icon: LegalIconName;
  order: number;
  effective: string;
  updated: string;
  draft: boolean;
};

export type TocItem = { id: string; text: string };

const legalDir = path.join(process.cwd(), 'content', 'legal');

function toIsoDate(value: unknown): string {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
}

function toLegalIcon(value: unknown, slug: string): LegalIconName {
  if (typeof value === 'string' && (LEGAL_ICON_NAMES as readonly string[]).includes(value)) {
    return value as LegalIconName;
  }
  throw new Error(`content/legal/${slug}.mdx has an unknown icon "${String(value)}"`);
}

export function getLegalDocs(): LegalDoc[] {
  return fs
    .readdirSync(legalDir)
    .filter((file) => file.endsWith('.mdx') && !file.startsWith('_'))
    .map((file) => {
      const slug = file.replace(/\.mdx$/, '');
      const { data, content } = matter(fs.readFileSync(path.join(legalDir, file), 'utf8'));
      const heading = /^#\s+(.+?)\s*$/m.exec(content)?.[1];
      const title = data.title || heading || data.label;
      if (typeof title !== 'string' || !title.trim()) {
        throw new Error(`content/legal/${slug}.mdx has no title or page heading`);
      }
      return {
        slug,
        title,
        label: String(data.label),
        description: typeof data.description === 'string' ? data.description : '',
        icon: toLegalIcon(data.icon, slug),
        order: Number(data.order),
        effective: toIsoDate(data.effective),
        updated: toIsoDate(data.updated),
        draft: data.draft === true,
      };
    })
    .sort((a, b) => a.order - b.order);
}

export function getLegalDoc(slug: string): LegalDoc | undefined {
  return getLegalDocs().find((doc) => doc.slug === slug);
}

// Ids match rehype-slug, which slugs each heading with github-slugger in document order.
export function getLegalToc(slug: string): TocItem[] {
  const { content } = matter(fs.readFileSync(path.join(legalDir, `${slug}.mdx`), 'utf8'));
  const slugger = new GithubSlugger();
  return content.split('\n').flatMap((line) => {
    const match = /^##\s+(.+?)\s*$/.exec(line);
    if (!match) return [];
    const text = match[1];
    return [{ id: slugger.slug(text), text }];
  });
}

// Takes an ISO date (YYYY-MM-DD) and formats it in UTC so the day never shifts.
export function formatLegalDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}
