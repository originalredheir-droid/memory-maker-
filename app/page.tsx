import ParentHomeView from '@/components/ParentHomeView';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Corporate Gifts, Souvenirs & Events | Memory Makers',
  'Discover corporate gifts, custom souvenirs, event planning, and community initiatives from Memory Makers in Bhopal, Madhya Pradesh, India.',
  '/'
);

export default function HomePage() {
  return <ParentHomeView />;
}
