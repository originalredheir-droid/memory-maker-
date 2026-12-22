import { AboutMemoryMakersView } from '@/components/DivisionViews';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'About Memory Makers | Bhopal Gifting & Events',
  'Get to know Memory Makers in Bhopal and explore our corporate gifts, customized souvenirs, and event experiences.',
  '/about'
);

export default function AboutPage() {
  return <AboutMemoryMakersView />;
}
