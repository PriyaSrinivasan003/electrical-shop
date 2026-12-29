import {
  COMPANY_INFO,
  PVC_PIPE_PRODUCTS,
  ELECTRICAL_WIRE_PRODUCTS,
} from './content.js';

// Change this once when the production domain changes.
export const SITE_URL = 'https://electrical-shop-sigma.vercel.app';
export const OG_IMAGE = `${SITE_URL}/images/og-image.jpg`;

export const OFFICES = [
  {
    id: 'corporate',
    name: 'VRL Wires and Cables - Corporate Office (HQ)',
    phone: '+91 88982 41100',
    street: 'A-5/4, 2nd Floor, Jhilmil Industrial Area',
    city: 'Delhi',
    region: 'Delhi',
    postalCode: '110095',
    map: 'https://www.google.com/maps/search/?api=1&query=A-5%2F4%2C%20Jhilmil%20Industrial%20Area%2C%20Delhi%20110095',
  },
];

const abs = (src) => (src.startsWith('http') ? src : `${SITE_URL}${encodeURI(src)}`);

export const FAQS = {
  home: [
    {
      q: 'What does VRL Wires and Cables manufacture?',
      a: 'VRL Wires and Cables manufactures and supplies FR and FR-LSH copper house wiring cables, rigid PVC electrical conduit pipes, lead-free UPVC and CPVC plumbing pipes, SWR drainage pipes and PVC/UPVC fittings for residential, commercial and industrial projects.',
    },
    {
      q: 'Where is VRL Wires and Cables located?',
      a: `The corporate office is at ${COMPANY_INFO.address}.`,
    },
    {
      q: 'Are your products BIS and ISO certified?',
      a: `Yes. The company holds ${COMPANY_INFO.certifications.join(', ')} certifications.`,
    },
    {
      q: 'How can I request a quote for bulk or BOQ requirements?',
      a: `Call ${COMPANY_INFO.phone}, email ${COMPANY_INFO.email}, or use the Contact page. Contractors and builders receive a response within 2 business hours, and BOQ sheets sent by email are quoted line by line.`,
    },
  ],
  pvc: [
    {
      q: 'What is the difference between PVC, UPVC and CPVC pipes?',
      a: 'PVC conduit pipes protect electrical wiring. UPVC (unplasticized PVC) pipes are used for potable cold-water plumbing. CPVC (chlorinated PVC) pipes withstand higher temperatures and are used for hot and cold water lines.',
    },
    {
      q: 'Which PVC pipe is used for electrical conduit?',
      a: 'Rigid heavy-mechanical-stress (HMS) PVC conduit such as the Polyhills 25mm pipe, made to IS:9537 Part 3, is used for concealed slab, wall and surface wiring. It is fire retardant and corrosion and termite proof.',
    },
    {
      q: 'Are your UPVC plumbing pipes safe for drinking water?',
      a: 'Yes. The UPVC plumbing pipes are lead-free and non-toxic, available in SCH 40 and SCH 80 from 15mm to 100mm NB, and jointed with solvent cement.',
    },
    {
      q: 'What drainage pipes do you supply?',
      a: 'We supply SWR (soil, waste and rainwater) drainage pipes along with precision-moulded PVC and UPVC fittings.',
    },
  ],
  wires: [
    {
      q: 'Which wire size is used for house wiring?',
      a: 'As a general guide, 1.0 sq.mm and 1.5 sq.mm single-core wires are used for lighting and fan circuits, and 2.5 sq.mm for power sockets and appliances. A licensed electrician should confirm sizing for each load.',
    },
    {
      q: 'What is FR-LSH wire?',
      a: 'FR-LSH stands for flame retardant, low smoke and halogen. These wires resist flame spread and release less smoke if they burn, which improves safety in buildings.',
    },
    {
      q: 'Are your wires made of copper?',
      a: 'Yes. The range uses electrolytic-grade copper conductors in multi-strand construction for flexibility and low resistance.',
    },
    {
      q: 'Do you supply wires in bulk or drum packing?',
      a: 'Yes. Coils and boxes are available for house wiring, and drum packing for industrial single-core VIR copper wires. Contact us for quantities and pricing.',
    },
  ],
  about: [
    {
      q: 'When was VRL Wires and Cables established?',
      a: `The company was established in ${COMPANY_INFO.yearEstablished} and serves contractors, builders, dealers and industrial buyers across Tamil Nadu and Karnataka.`,
    },
    {
      q: 'What quality certifications does the company hold?',
      a: `${COMPANY_INFO.certifications.join(', ')}.`,
    },
  ],
  contact: [
    {
      q: 'What are the working hours?',
      a: COMPANY_INFO.workingHours,
    },
    {
      q: 'How do I contact the head office?',
      a: `Call ${COMPANY_INFO.phone} or email ${COMPANY_INFO.email}. The head office is at ${COMPANY_INFO.address}.`,
    },
  ],
};

export const PAGES = {
  '/': {
    key: 'home',
    title: 'VRL Wires and Cables | PVC Pipes, Copper Wires & Cables Manufacturer in Delhi & Tamil Nadu',
    description:
      'BIS & ISO certified manufacturer of FR-LSH copper wires, PVC electrical conduits, UPVC & CPVC plumbing pipes and fittings. Corporate office in Delhi.',
    summary:
      'VRL Wires and Cables is a Tamil Nadu based manufacturer and distributor of FR and FR-LSH copper house wiring cables, rigid PVC electrical conduit, UPVC/CPVC plumbing pipes, SWR drainage pipes and fittings.',
  },
  '/about': {
    key: 'about',
    title: 'About VRL Wires and Cables | ISO 9001 & BIS Certified Manufacturer',
    description: `Learn about VRL Wires and Cables: established ${COMPANY_INFO.yearEstablished}, ISO 9001:2015 and BIS certified wire, cable and PVC pipe manufacturer serving contractors and builders.`,
    summary: 'About the company, its experience, certifications and quality commitments.',
  },
  '/pvc-pipes': {
    key: 'pvc',
    title: 'PVC, UPVC & CPVC Pipes and Fittings | VRL Wires and Cables',
    description:
      'Rigid PVC electrical conduit pipes, lead-free UPVC and CPVC plumbing pipes, SWR drainage pipes and heavy PVC fittings. IS and ASTM standard, bulk supply in Tamil Nadu.',
    summary: 'Catalogue of PVC conduit, UPVC, CPVC, SWR pipes and fittings with specifications.',
  },
  '/wires-cables': {
    key: 'wires',
    title: 'FR & FR-LSH Copper Wires and Cables (1.0 - 6.0 Sq.mm) | VRL Wires and Cables',
    description:
      'Single-core multi-strand copper house wiring cables from 1.0 to 6.0 sq.mm, FR PVC and FR-LSH wires, and industrial VIR copper wires. BIS & ISO certified, bulk supply.',
    summary: 'Catalogue of FR / FR-LSH copper wires and cables with sizes, colours and packing.',
  },
  '/contact': {
    key: 'contact',
    title: 'Contact VRL Wires and Cables | Delhi Office',
    description: `Request a quote or visit our corporate office in Delhi. Call ${COMPANY_INFO.phone} or email ${COMPANY_INFO.email}. Mon-Sat 10 AM - 8 PM.`,
    summary: 'Contact details, office address, map link and enquiry form.',
  },
};

// ---------- JSON-LD builders ----------
const orgId = `${SITE_URL}/#organization`;

export const organizationLd = () => ({
  '@type': ['Organization', 'Manufacturer'],
  '@id': orgId,
  name: COMPANY_INFO.name,
  slogan: COMPANY_INFO.tagline,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  image: OG_IMAGE,
  foundingDate: COMPANY_INFO.yearEstablished,
  email: COMPANY_INFO.email,
  telephone: COMPANY_INFO.phone,
  areaServed: [
    { '@type': 'State', name: 'Tamil Nadu' },
    { '@type': 'State', name: 'Karnataka' },
    { '@type': 'Country', name: 'India' },
  ],
  hasCredential: COMPANY_INFO.certifications.map((c) => ({
    '@type': 'EducationalOccupationalCredential',
    name: c,
  })),
  knowsAbout: [
    'PVC electrical conduit pipes',
    'UPVC plumbing pipes',
    'CPVC hot and cold water pipes',
    'FR-LSH copper wires',
    'House wiring cables',
    'SWR drainage pipes',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: COMPANY_INFO.phone,
      email: COMPANY_INFO.email,
      areaServed: 'IN',
      availableLanguage: ['English', 'Tamil', 'Kannada'],
    },
  ],
});

export const localBusinessesLd = () =>
  OFFICES.map((o) => ({
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#office-${o.id}`,
    name: o.name,
    parentOrganization: { '@id': orgId },
    url: `${SITE_URL}/contact`,
    image: OG_IMAGE,
    telephone: o.phone,
    email: COMPANY_INFO.email,
    hasMap: o.map,
    address: {
      '@type': 'PostalAddress',
      streetAddress: o.street,
      addressLocality: o.city,
      addressRegion: o.region,
      postalCode: o.postalCode,
      addressCountry: 'IN',
    },
    ...(o.lat && { geo: { '@type': 'GeoCoordinates', latitude: o.lat, longitude: o.lng } }),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '20:00',
    },
  }));

export const websiteLd = () => ({
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: COMPANY_INFO.name,
  publisher: { '@id': orgId },
  inLanguage: 'en-IN',
});

export const productLd = (p) => ({
  '@type': 'Product',
  name: p.name,
  description: p.description,
  category: p.category,
  image: abs(p.image),
  brand: { '@type': 'Brand', name: p.name.includes('Polyhills') ? 'Polyhills' : COMPANY_INFO.name },
  manufacturer: { '@id': orgId },
  additionalProperty: (p.specs || []).map((s) => ({
    '@type': 'PropertyValue',
    name: s.label,
    value: s.value,
  })),
});

export const itemListLd = (name, products) => ({
  '@type': 'ItemList',
  name,
  itemListElement: products.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: productLd(p),
  })),
});

export const faqLd = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const breadcrumbLd = (path, title) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    ...(path === '/'
      ? []
      : [{ '@type': 'ListItem', position: 2, name: title, item: `${SITE_URL}${path}` }]),
  ],
});

const SHORT = { '/about': 'About Us', '/pvc-pipes': 'PVC Pipes', '/wires-cables': 'Wires & Cables', '/contact': 'Contact Us' };

// Full JSON-LD graph for a route (shared by React and the prerender script).
export function graphFor(path) {
  const page = PAGES[path];
  const g = [organizationLd(), websiteLd(), breadcrumbLd(path, SHORT[path])];
  if (path === '/pvc-pipes') g.push(itemListLd('PVC, UPVC & CPVC Pipes and Fittings', PVC_PIPE_PRODUCTS));
  if (path === '/wires-cables') g.push(itemListLd('FR & FR-LSH Copper Wires and Cables', ELECTRICAL_WIRE_PRODUCTS));
  if (path === '/contact' || path === '/') g.push(...localBusinessesLd());
  g.push(faqLd(FAQS[page.key]));
  return { '@context': 'https://schema.org', '@graph': g };
}
