import { SocialWorkProgramsPage } from '@/components/SocialWorkInstitutionalPages';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Our Programs | Shubh Shree Seva Samiti',
  'Explore the Samiti’s stated areas of work in child education, women’s empowerment, community welfare, skill development, and awareness.',
  '/social-work/programs'
);

export default function SocialWorkProgramsRoute() {
  return <SocialWorkProgramsPage />;
}
