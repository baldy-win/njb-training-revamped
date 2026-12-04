/** JSON-LD graph for each page: WebSite, the business (Organization + LocalBusiness) and the WebPage. */
import { business, addressLines, phoneE164ish } from '../data/business';

export function schemaGraph(opts: { site: URL; url: URL; title: string; description: string; logoUrl: string; logoWidth: number; logoHeight: number; ogImage: string }) {
  const home = new URL('/', opts.site).href;
  const org = `${home}#organization`;
  const website = `${home}#website`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': opts.url.href,
        url: opts.url.href,
        name: opts.title,
        description: opts.description,
        isPartOf: { '@id': website },
        about: { '@id': org },
        primaryImageOfPage: { '@type': 'ImageObject', url: opts.ogImage, width: 1200, height: 630 },
        inLanguage: 'en-US',
      },
      {
        '@type': 'WebSite',
        '@id': website,
        url: home,
        name: business.name,
        description: business.tagline,
        publisher: { '@id': org },
        inLanguage: 'en-US',
      },
      {
        '@type': ['Organization', 'LocalBusiness'],
        '@id': org,
        name: business.name,
        url: home,
        logo: { '@type': 'ImageObject', url: opts.logoUrl, width: opts.logoWidth, height: opts.logoHeight, caption: business.name },
        image: opts.logoUrl,
        sameAs: business.sameAs,
        description: 'Personal training in Mount Pleasant, SC: one-on-one, partner and small group training with certified trainer Nick Baldwin.',
        address: {
          '@type': 'PostalAddress',
          streetAddress: addressLines[0],
          addressLocality: business.city,
          addressRegion: business.state,
          postalCode: business.zip,
          addressCountry: 'US',
        },
        telephone: phoneE164ish(),
        email: business.email,
        hasMap: `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(business.googlePlaceId)}`,
        areaServed: business.areaServed.map((name) => ({ '@type': 'City', name: `${name}, SC` })),
        founder: {
          '@type': 'Person',
          name: 'Nick Baldwin',
          jobTitle: 'Certified Personal Trainer',
          alumniOf: { '@type': 'CollegeOrUniversity', name: 'Union College' },
        },
        makesOffer: ['One-on-One Personal Training', 'Partner Training', 'Small Group Training'].map((name) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name, url: new URL('/services/', opts.site).href },
        })),
      },
    ],
  };
}
