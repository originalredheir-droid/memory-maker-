import { SocialWorkAboutPage } from '@/components/SocialWorkInstitutionalPages';
import { createSocialWorkMetadata } from '@/lib/social-work-content';

export const metadata = createSocialWorkMetadata(
  'About Shubh Shree Seva Samiti | Founder Smt. Rashmi Pandey',
  'Meet Smt. Rashmi Pandey, founder of Shubh Shree Seva Samiti, and learn about the Samiti’s community work and Alpana Sharma’s role as Program Director – Initiatives.',
  '/social-work/about'
);

export default function SocialWorkAboutRoute() {
  return <SocialWorkAboutPage />;
}
