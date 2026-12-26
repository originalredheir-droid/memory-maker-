import { SocialWorkProgramsPage } from '@/components/SocialWorkInstitutionalPages';
import {
  createSocialWorkMetadata,
  SOCIAL_WORK_SHARE_IMAGES,
} from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Social Welfare Programs | Shubh Shree Seva Samiti, Bhopal',
  'Explore the Samiti’s stated work in child education, women’s empowerment and health, community welfare, skill development, and social awareness across Bhopal.',
  '/social-work/programs',
  SOCIAL_WORK_SHARE_IMAGES.programs
);

export default function SocialWorkProgramsRoute() {
  return <SocialWorkProgramsPage />;
}
