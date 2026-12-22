import { SocialWorkView } from '@/components/DivisionViews';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Community Work Gallery | Shubh Shree Seva Samiti',
  'Browse photographs documenting community activities and social welfare work associated with Shubh Shree Seva Samiti in Bhopal.',
  '/social-work/gallery'
);

export default function SocialWorkGalleryPage() {
  return <SocialWorkView page="gallery" />;
}
