import type { MDXComponents } from 'mdx/types';
import type { ReactNode } from 'react';
import { Info, ShieldCheck } from 'lucide-react';

// How each piece of Markdown looks on the legal pages.
// Two extra components can be used inside any .mdx file:
//   <ShortVersion> - the plain-language summary card at the top
//   <Callout>      - a highlighted note (e.g. how to complain to the ODPC)

function ShortVersion({ children }: { children: ReactNode }) {
  return (
    <aside className="not-prose mb-gutter-xl rounded-xl border border-border bg-surface p-gutter-xl">
      <div className="mb-gutter-md flex items-center gap-gutter-sm">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-container">
          <Info className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden />
        </span>
        <p className="font-headline text-headline-sm text-ink">The short version</p>
      </div>
      <div className="[&_li]:relative [&_li]:pl-gutter-md [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[11px] [&_li]:before:h-1.5 [&_li]:before:w-1.5 [&_li]:before:rounded-full [&_li]:before:bg-primary [&_li]:text-ink [&_ul]:m-0 [&_ul]:flex [&_ul]:list-none [&_ul]:flex-col [&_ul]:gap-gutter-sm [&_ul]:p-0">
        {children}
      </div>
    </aside>
  );
}

function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="my-gutter-lg flex items-start gap-gutter-md rounded-xl border border-border bg-surface p-gutter-lg">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-container">
        <ShieldCheck className="h-4 w-4 text-primary" strokeWidth={1.75} aria-hidden />
      </span>
      <div className="font-body text-body-reading text-ink [&>p]:m-0">{children}</div>
    </div>
  );
}

const components: MDXComponents = {
  h2: (props) => (
    <h2
      className="mt-gutter-xl scroll-mt-28 border-t border-border pt-gutter-xl font-headline text-headline-sm text-ink first:mt-0 first:border-0 first:pt-0"
      {...props}
    />
  ),
  h3: (props) => <h3 className="mt-gutter-lg scroll-mt-28 font-title text-title-md text-ink" {...props} />,
  p: (props) => <p className="my-gutter-md font-body text-body-reading text-ink-secondary" {...props} />,
  ul: (props) => <ul className="my-gutter-md list-disc space-y-gutter-xs pl-6 text-body-reading text-ink-secondary marker:text-primary" {...props} />,
  ol: (props) => <ol className="my-gutter-md list-decimal space-y-gutter-xs pl-6 text-body-reading text-ink-secondary marker:text-ink-secondary" {...props} />,
  li: (props) => <li className="pl-1" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  a: (props) => <a className="font-medium text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary" {...props} />,
  hr: () => <hr className="my-gutter-xl border-border" />,
  blockquote: (props) => <blockquote className="my-gutter-md border-l-2 border-primary pl-gutter-md text-ink" {...props} />,
  table: (props) => (
    <div className="relative my-gutter-lg rounded-xl border border-border bg-surface">
      <div className="overflow-x-auto rounded-xl">
        <table className="w-full border-collapse text-left" {...props} />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-8 rounded-r-xl bg-gradient-to-l from-surface to-transparent md:hidden"
      />
    </div>
  ),
  thead: (props) => <thead className="border-b border-border bg-paper" {...props} />,
  tbody: (props) => <tbody className="divide-y divide-border" {...props} />,
  th: (props) => <th className="px-gutter-md py-gutter-sm font-label text-label-md text-ink" {...props} />,
  td: (props) => <td className="px-gutter-md py-gutter-md align-top font-body text-body-md text-ink-secondary" {...props} />,
  ShortVersion,
  Callout,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
