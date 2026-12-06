import type { Metadata } from 'next';
import { SocialWorkView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'Social Work Gallery | Shubh Shree Seva Samiti',
  description:
    'Explore photographs from Shubh Shree Seva Samiti’s community and social welfare initiatives.',
  alternates: { canonical: '/social-work/gallery' },
};

export default function SocialWorkGalleryPage() {
  return <SocialWorkView page="gallery" />;
}
