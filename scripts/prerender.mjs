// Post-build: writes dist/<route>/index.html with page-specific head tags,
// JSON-LD and crawlable text, so crawlers that skip JavaScript (many AI bots)
// still read real content. Also generates sitemap.xml and llms.txt.
import fs from 'node:fs';
import path from 'node:path';
import { PAGES, FAQS, SITE_URL, graphFor } from '../src/data/seo.js';
import { COMPANY_INFO, PVC_PIPE_PRODUCTS, ELECTRICAL_WIRE_PRODUCTS } from '../src/data/content.js';

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const list = (items) =>
  `<ul>${items.map((p) => `<li><strong>${esc(p.name)}</strong> (${esc(p.category)}): ${esc(p.description)}</li>`).join('')}</ul>`;

function body(route) {
  const page = PAGES[route];
  let h = `<h1>${esc(page.title)}</h1><p>${esc(page.summary)} ${esc(page.description)}</p>`;
  if (route === '/' || route === '/pvc-pipes') h += `<h2>PVC, UPVC & CPVC Pipes</h2>${list(PVC_PIPE_PRODUCTS)}`;
  if (route === '/' || route === '/wires-cables') h += `<h2>Wires & Cables</h2>${list(ELECTRICAL_WIRE_PRODUCTS)}`;
  h += `<h2>Contact</h2><p>${esc(COMPANY_INFO.name)}, ${esc(COMPANY_INFO.address)}. Phone ${esc(COMPANY_INFO.phone)}, email ${esc(COMPANY_INFO.email)}. ${esc(COMPANY_INFO.workingHours)}.</p>`;
  h += `<h2>FAQ</h2>${FAQS[page.key].map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}`;
  h += `<nav>${Object.keys(PAGES).map((r) => `<a href="${r}">${esc(PAGES[r].title)}</a>`).join(' ')}</nav>`;
  return h;
}

for (const route of Object.keys(PAGES)) {
  const page = PAGES[route];
  const url = `${SITE_URL}${route === '/' ? '' : route}`;
  const head = `<!--seo-start-->
    <title data-seo>${esc(page.title)}</title>
    <meta data-seo name="description" content="${esc(page.description)}" />
    <link data-seo rel="canonical" href="${url}" />
    <meta data-seo property="og:title" content="${esc(page.title)}" />
    <meta data-seo property="og:description" content="${esc(page.description)}" />
    <meta data-seo property="og:url" content="${url}" />
    <meta data-seo property="og:image" content="${SITE_URL}/images/og-image.jpg" />
    <meta data-seo name="twitter:title" content="${esc(page.title)}" />
    <meta data-seo name="twitter:description" content="${esc(page.description)}" />
    <script data-seo type="application/ld+json">${JSON.stringify(graphFor(route)).replace(/</g, '\\u003c')}</script>
    <!--seo-end-->`;
  let html = template.replace(/<!--seo-start-->[\s\S]*?<!--seo-end-->/, head);
  html = html.replace('<div id="root"></div>', `<div id="root">${body(route)}</div>`);
  const out = route === '/' ? path.join(dist, 'index.html') : path.join(dist, route, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(PAGES)
    .map((r) => `  <url><loc>${SITE_URL}${r === '/' ? '' : r}</loc><lastmod>${today}</lastmod><priority>${r === '/' ? '1.0' : '0.8'}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);

const llms = `# ${COMPANY_INFO.name}

> ${PAGES['/'].summary}

- Established: ${COMPANY_INFO.yearEstablished}
- Certifications: ${COMPANY_INFO.certifications.join(', ')}
- Head office: ${COMPANY_INFO.address}, Tamil Nadu, India (branches: Erode, Salem)
- Phone: ${COMPANY_INFO.phone} | Email: ${COMPANY_INFO.email}
- Hours: ${COMPANY_INFO.workingHours}

## Pages
${Object.entries(PAGES).map(([r, p]) => `- [${p.title}](${SITE_URL}${r === '/' ? '' : r}): ${p.summary}`).join('\n')}

## Products
${[...PVC_PIPE_PRODUCTS, ...ELECTRICAL_WIRE_PRODUCTS].map((p) => `- ${p.name} (${p.category})`).join('\n')}
`;
fs.writeFileSync(path.join(dist, 'llms.txt'), llms);
console.log('Prerendered', Object.keys(PAGES).length, 'pages + sitemap.xml + llms.txt');
