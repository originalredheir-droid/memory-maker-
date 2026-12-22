import { SocialWorkView } from '@/components/DivisionViews';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Shubh Shree Seva Samiti | Social Welfare in Bhopal',
  'Learn about Shubh Shree Seva Samiti and its community welfare, education, women’s empowerment, and social-awareness initiatives in Bhopal.',
  '/social-work'
);

export default function SocialWorkHomePage() {
  return <SocialWorkView page="home" />;
}
