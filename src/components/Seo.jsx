import { useEffect } from 'react';
import { PAGES, SITE_URL, OG_IMAGE, graphFor } from '../data/seo';

// React 19 hoists <title>, <meta> and <link> into <head> automatically.
export default function Seo({ path }) {
  const page = PAGES[path];
  // Drop the static/prerendered head tags once React manages them.
  useEffect(() => {
    document.head.querySelectorAll('[data-seo]').forEach((n) => n.remove());
  }, [path]);
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={OG_IMAGE} />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graphFor(path)) }}
      />
    </>
  );
}
