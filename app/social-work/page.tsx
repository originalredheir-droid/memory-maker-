import { SocialWorkView } from '@/components/DivisionViews';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Shubh Shree Seva Samiti | Social Work | Memory Makers',
  'Meet Shubh Shree Seva Samiti through real photos, a video from the field, and an overview of its community work in Bhopal.',
  '/social-work'
);

export default function SocialWorkHomePage() {
  return <SocialWorkView page="home" />;
}
