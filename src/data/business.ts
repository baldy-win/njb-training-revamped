/**
 * Business details used across the site (header, footer, contact blocks, JSON-LD).
 * Replaces the NJB Pro plugin's settings screen: change a value here and redeploy.
 */
export const business = {
  name: 'NJB Training',
  tagline: 'Feel Better, Move Better, Look Better',
  phone: '(859)401-2573',
  email: 'nick@njbtraining.com',
  street1: '1985 Riviera Drive, Suite 101',
  street2: '',
  city: 'Mount Pleasant',
  state: 'SC',
  zip: '29464',
  googlePlaceId: 'ChIJZ8X92rwuyi0RAxTt8TOK2mM',
  bookingUrl: 'https://squareup.com/appointments/book/90gn04gkw254t4/L23098H1ATVN2/start',
  gtmId: 'GTM-N3DW9FT',
  sameAs: ['https://nextdoor.com/pages/njb-training-mount-pleasant-sc/'],
  areaServed: ['Mount Pleasant', 'Daniel Island', 'Isle of Palms', "Sullivan's Island", 'Dewees Island', 'Charleston'],
};

export const phoneHref = 'tel:' + business.phone.replace(/[^0-9+]/g, '');

export const addressLines: [string, string] = [
  `${business.street1} ${business.street2}`.trim(),
  `${business.city}, ${business.state} ${business.zip}`,
];

const mapsQuery = encodeURIComponent(`NJB Training, ${addressLines.join(', ')}`);
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}&query_place_id=${encodeURIComponent(business.googlePlaceId)}`;
export const mapEmbedUrl = `https://www.google.com/maps?output=embed&q=${mapsQuery}`;

/** Phone as +1-859-401-2573 for structured data. */
export function phoneE164ish() {
  const d = business.phone.replace(/\D/g, '');
  return d.length === 10 ? `+1-${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}` : business.phone;
}

/** Site menu, used in the header and footer. */
export const nav: [label: string, href: string][] = [
  ['Home', '/'],
  ['Services', '/services/'],
  ['About', '/about/'],
  ['Reviews', '/#reviews'],
  ['Contact', '/contact/'],
];
