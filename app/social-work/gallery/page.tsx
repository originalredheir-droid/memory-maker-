import { SocialWorkView } from '@/components/DivisionViews';
import {
  createSocialWorkMetadata,
  SOCIAL_WORK_SHARE_IMAGES,
} from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Community Work Photos | Shubh Shree Seva Samiti, Bhopal',
  'Browse community photos from educational outreach, local visits, and social-welfare activities by Shubh Shree Seva Samiti in Bhopal.',
  '/social-work/gallery',
  SOCIAL_WORK_SHARE_IMAGES.gallery
);

export default function SocialWorkGalleryPage() {
  return <SocialWorkView page="gallery" />;
}
