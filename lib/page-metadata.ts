import type { Metadata } from 'next';

const SOCIAL_IMAGE = {
  url: '/images/brand/memory-makers-social-share.png',
  width: 1200,
  height: 630,
};

export function createPageMetadata(
  title: string,
  description: string,
  canonical: string
): Metadata {
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'Memory Makers',
      type: 'website',
      images: [{ ...SOCIAL_IMAGE, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [SOCIAL_IMAGE.url],
    },
  };
}
