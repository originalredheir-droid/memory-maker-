import { SocialWorkView } from '@/components/DivisionViews';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Social Work Gallery | Shubh Shree Seva Samiti',
  'Photographs of the people, places, and community activities connected to Shubh Shree Seva Samiti.',
  '/social-work/gallery'
);

export default function SocialWorkGalleryPage() {
  return <SocialWorkView page="gallery" />;
}
