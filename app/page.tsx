import ParentHomeView from '@/components/ParentHomeView';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Corporate Gifts, Events & Souvenirs | Memory Makers',
  'Explore corporate gifts and souvenirs, event services, and community work from Memory Makers in Bhopal, India.',
  '/'
);

export default function HomePage() {
  return <ParentHomeView />;
}
