import Home from './home';
import {
  absoluteUrl,
  buildPageMetadata,
  SITE_DESCRIPTION,
  SITE_NAME,
} from '../lib/seo';

export const metadata = buildPageMetadata({
  title: 'Web Development, Shopify & Video Editing',
  description: SITE_DESCRIPTION,
  path: '/',
});

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': absoluteUrl('/#organization'),
      name: SITE_NAME,
      url: absoluteUrl('/'),
      description: SITE_DESCRIPTION,
      logo: absoluteUrl('/logo.png'),
      email: 'contact.weblynx.hive@gmail.com',
      founder: {
        '@type': 'Person',
        name: 'Kumail Raza',
        url: 'https://devkumailraza.site/',
      },
      address: {
        '@type': 'PostalAddress',
        addressCountry: 'PK',
      },
      areaServed: 'Worldwide',
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      name: SITE_NAME,
      url: absoluteUrl('/'),
      inLanguage: 'en',
      publisher: { '@id': absoluteUrl('/#organization') },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <Home />
    </>
  );
}
