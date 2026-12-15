import { SocialWorkView } from '@/components/DivisionViews';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'Shubh Shree Seva Samiti | Social Work',
  'Learn about Shubh Shree Seva Samiti, its community programmes, and social welfare activities in Bhopal.',
  '/social-work'
);

export default function SocialWorkHomePage() {
  return <SocialWorkView page="home" />;
}
