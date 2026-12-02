import type { Metadata } from 'next';
import { SocialWorkView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'Gallery | Social Work | Memory Makers',
  description: 'Approved photographs from the Social Work division.',
  alternates: { canonical: '/social-work/gallery' },
};

export default function SocialWorkGalleryPage() {
  return <SocialWorkView page="gallery" />;
}
