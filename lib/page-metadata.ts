import type { Metadata } from 'next';

const SOCIAL_IMAGE = {
  url: '/images/brand/memory-makers-social-share.png',
  width: 1200,
  height: 630,
};

interface PageSocialImage {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
}

export function createPageMetadata(
  title: string,
  description: string,
  canonical: string,
  image?: PageSocialImage
): Metadata {
  const socialImage = image
    ? { ...image, alt: image.alt ?? title }
    : { ...SOCIAL_IMAGE, alt: title };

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
      locale: 'en_IN',
      images: [socialImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage.url],
    },
  };
}
