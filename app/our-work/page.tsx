import OurWorkView from '@/components/OurWorkView';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Our Work | Memory Makers',
  'See selected event moments and gifting work from Memory Makers.',
  '/our-work'
);

export default function OurWorkPage() {
  return <OurWorkView />;
}
