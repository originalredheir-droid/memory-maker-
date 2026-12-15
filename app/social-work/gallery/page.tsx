import { SocialWorkView } from '@/components/DivisionViews';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Social Work Gallery | Shubh Shree Seva Samiti',
  'Accessible photo stories of the people, places, and community activities connected to Shubh Shree Seva Samiti.',
  '/social-work/gallery'
);

export default function SocialWorkGalleryPage() {
  return <SocialWorkView page="gallery" />;
}
