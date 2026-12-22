import { SocialWorkProgramsPage } from '@/components/SocialWorkInstitutionalPages';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Social Welfare Programs | Shubh Shree Seva Samiti',
  'Explore the Samiti’s stated work across child education, women’s empowerment, community welfare, skill development, and social awareness.',
  '/social-work/programs'
);

export default function SocialWorkProgramsRoute() {
  return <SocialWorkProgramsPage />;
}
