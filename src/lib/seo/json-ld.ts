import { Document } from '@contentful/rich-text-types';

import { absoluteUrl, mapsPlaceUrl, SITE_BUSINESS } from '@src/lib/seo/site-business';

type JsonLd = Record<string, unknown>;

export const richTextToPlainText = (document?: Document | null): string => {
  if (!document) return '';

  const walk = (node: unknown): string => {
    if (!node || typeof node !== 'object') return '';
    const value = node as { nodeType?: string; value?: string; content?: unknown[] };
    if (value.nodeType === 'text') return value.value ?? '';
    if (!Array.isArray(value.content)) return '';
    return value.content.map(walk).join(value.nodeType === 'paragraph' ? ' ' : '');
  };

  return walk(document).replace(/\s+/g, ' ').trim();
};

export const buildLocalBusinessJsonLd = (): JsonLd => {
  const url = absoluteUrl('/');

  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'MedicalBusiness', 'HealthAndBeautyBusiness'],
    '@id': `${url}#business`,
    name: SITE_BUSINESS.name,
    legalName: SITE_BUSINESS.legalName,
    description: SITE_BUSINESS.description,
    url,
    image: absoluteUrl('/apple-touch-icon.png'),
    email: SITE_BUSINESS.email,
    telephone: SITE_BUSINESS.telephoneE164,
    priceRange: SITE_BUSINESS.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_BUSINESS.streetAddress,
      addressLocality: SITE_BUSINESS.addressLocality,
      addressRegion: SITE_BUSINESS.addressRegion,
      postalCode: SITE_BUSINESS.postalCode,
      addressCountry: SITE_BUSINESS.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_BUSINESS.latitude,
      longitude: SITE_BUSINESS.longitude,
    },
    hasMap: mapsPlaceUrl(),
    sameAs: [SITE_BUSINESS.instagramUrl],
    areaServed: SITE_BUSINESS.areaServed.map(name => ({
      '@type': 'City',
      name,
    })),
    openingHoursSpecification: SITE_BUSINESS.openingHours.flatMap(block =>
      block.days.map(day => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: day,
        opens: block.opens,
        closes: block.closes,
      })),
    ),
    makesOffer: SITE_BUSINESS.services.map(service => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url: absoluteUrl(service.path),
        areaServed: SITE_BUSINESS.areaServed.map(name => ({
          '@type': 'City',
          name,
        })),
        provider: {
          '@id': `${url}#business`,
        },
      },
    })),
  };
};

export const buildWebsiteJsonLd = (): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${absoluteUrl('/')}#website`,
  name: SITE_BUSINESS.name,
  url: absoluteUrl('/'),
  description: SITE_BUSINESS.description,
  publisher: {
    '@id': `${absoluteUrl('/')}#business`,
  },
  inLanguage: 'en-AU',
});

export const buildBreadcrumbJsonLd = (
  items: Array<{ name: string; path: string }>,
): JsonLd | null => {
  if (items.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
};

export const buildFaqPageJsonLd = (
  faqs: Array<{ question: string; answer: string }>,
): JsonLd | null => {
  const valid = faqs.filter(faq => faq.question.trim() && faq.answer.trim());
  if (valid.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: valid.map(faq => ({
      '@type': 'Question',
      name: faq.question.trim(),
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.trim(),
      },
    })),
  };
};

export const buildServiceJsonLd = (input: {
  name: string;
  description: string;
  path: string;
}): JsonLd => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: input.name,
  description: input.description,
  url: absoluteUrl(input.path),
  provider: {
    '@id': `${absoluteUrl('/')}#business`,
  },
  areaServed: SITE_BUSINESS.areaServed.map(name => ({
    '@type': 'City',
    name,
  })),
  serviceType: input.name,
});
