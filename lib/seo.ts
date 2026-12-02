import type { Metadata } from 'next';

export const SITE_URL = 'https://weblynxhive.co';
export const SITE_NAME = 'Weblynx Hive';
export const SITE_DESCRIPTION =
  'Weblynx Hive builds websites, Shopify stores and custom software, with video editing and digital marketing for businesses worldwide. Based in Pakistan.';

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export const SOCIAL_IMAGE = {
  url: absoluteUrl('/logo.png'),
  alt: 'Weblynx Hive — digital agency and software house',
};

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
};

export function buildPageMetadata({
  title,
  description,
  path,
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const url = absoluteUrl(path);

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url,
      images: [SOCIAL_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}
