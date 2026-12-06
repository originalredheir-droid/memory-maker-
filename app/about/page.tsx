import { AboutMemoryMakersView } from '@/components/DivisionViews';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'About Memory Makers',
  'Learn about Memory Makers, our souvenir and corporate gifting range, event services, and trusted brand partners. Based in Bhopal.',
  '/about'
);

export default function AboutPage() {
  return <AboutMemoryMakersView />;
}
