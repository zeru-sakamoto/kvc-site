import Link from 'next/link';
import JsonLd from './json-ld';
import { siteUrl } from '@/lib/content';

type LegalSection = {
  readonly heading: string;
  readonly body: readonly string[];
  readonly linkLabel?: string;
  readonly linkHref?: string;
};

export type LegalPageContent = {
  readonly slug: string;
  readonly title: string;
  readonly intro: string;
  readonly updated: string;
  readonly sections: readonly LegalSection[];
};

const linkClass =
  'mt-4 inline-block text-sm text-muted underline underline-offset-2 hover:text-primary';

// Shared by /privacy and /terms: intro (h1 + lede + "last updated") then one
// prose column. Not the DiscoveryPage template, which doesn't fit a legal doc.
export default function LegalPage({ page }: { page: LegalPageContent }) {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: page.title,
        item: `${siteUrl}/${page.slug}`,
      },
    ],
  };

  return (
    <div className="relative">
      <JsonLd data={breadcrumbLd} />

      {/* Read-once legal doc, same intro framing as /docs and /plugin. */}
      <section className="relative px-6 pb-8 pt-28 sm:pt-32">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-balance text-primary sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {page.intro}
          </p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-accent-cool">
            Last updated {page.updated}
          </p>
        </div>
      </section>

      <section className="relative border-t border-white/10 px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-2xl space-y-12">
          {page.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="font-display text-xl font-bold tracking-tight text-primary sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.linkHref &&
                (section.linkHref.startsWith('/') ? (
                  <Link href={section.linkHref} className={linkClass}>
                    {section.linkLabel}
                  </Link>
                ) : (
                  <a
                    href={section.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {section.linkLabel}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
