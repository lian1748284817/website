import ogImageSrc from '@images/social.png';

export const SITE = {
  title: 'Precision Machining',
  tagline: 'Precision CNC Machining',
  description:
    'A multilingual display website for a precision CNC machining company, presenting machining capabilities, equipment, representative cases, quality control, and inquiry paths.',
  description_short:
    'Precision CNC machining, equipment display, representative cases, and drawing-based inquiries.',
  url: 'https://www.lifan-tech.com',
  author: 'Precision Machining',
};

export const SEO = {
  title: SITE.title,
  description: SITE.description,
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    inLanguage: 'zh-CN',
    '@id': SITE.url,
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    isPartOf: {
      '@type': 'WebSite',
      url: SITE.url,
      name: SITE.title,
      description: SITE.description,
    },
  },
};

export const OG = {
  locale: 'zh_CN',
  type: 'website',
  url: SITE.url,
  title: `${SITE.title}: Precision CNC Machining`,
  description: SITE.description,
  image: ogImageSrc,
};

export const partnersData = [];
