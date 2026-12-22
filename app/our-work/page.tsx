import OurWorkView from '@/components/OurWorkView';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Corporate Gifting & Events Portfolio | Memory Makers',
  'Explore Memory Makers projects in corporate gifting, branded merchandise, custom keepsakes, and event production.',
  '/our-work'
);

export default function OurWorkPage() {
  return <OurWorkView />;
}
