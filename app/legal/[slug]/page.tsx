import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LegalContactCard } from '@/components/legal/LegalContactCard';
import { LegalDocHeader } from '@/components/legal/LegalDocHeader';
import { LegalSidebar } from '@/components/legal/LegalSidebar';
import { getLegalDoc, getLegalDocs, getLegalToc } from '@/lib/legal';

export const dynamicParams = false;

type LegalDocumentPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getLegalDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: LegalDocumentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) return {};

  return {
    title: doc.title,
    description: doc.description || doc.title,
    alternates: { canonical: `/legal/${doc.slug}/` },
    robots: doc.draft ? { index: false, follow: false } : undefined,
  };
}

export default async function LegalDocumentPage({ params }: LegalDocumentPageProps) {
  const { slug } = await params;
  const doc = getLegalDoc(slug);
  if (!doc) notFound();

  const { default: Content } = await import(`../../../content/legal/${slug}.mdx`);

  return (
    <main id="main" className="flex-1">
      <div className="mx-auto flex max-w-7xl flex-col gap-gutter-xl px-5 py-16 sm:px-6 md:py-20 lg:px-8 lg:py-section-lg">
        <LegalDocHeader doc={doc} />

        <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
          <aside className="lg:sticky lg:top-24 lg:col-span-3 lg:self-start">
            <LegalSidebar docs={getLegalDocs()} current={slug} toc={getLegalToc(slug)} />
          </aside>

          <article className="min-w-0 lg:col-span-9">
            <div className="max-w-2xl">
              <Content />
              <LegalContactCard />
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
