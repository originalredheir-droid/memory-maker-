import { SocialWorkView } from '@/components/DivisionViews';
import {
  createSocialWorkMetadata,
  SOCIAL_WORK_SHARE_IMAGES,
} from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Shubh Shree Seva Samiti | NGO in Bhopal',
  'Learn about Shubh Shree Seva Samiti, a Bhopal social welfare organization supporting child education, women’s empowerment, community development, and social awareness.',
  '/social-work',
  SOCIAL_WORK_SHARE_IMAGES.home
);

export default function SocialWorkHomePage() {
  return <SocialWorkView page="home" />;
}
