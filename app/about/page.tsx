import { AboutMemoryMakersView } from '@/components/DivisionViews';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'About Memory Makers | Founder Alpana Sharma',
  'Meet Alpana Sharma, founder of Memory Makers in Bhopal, and learn about her work in pan-India corporate gifting, customized souvenirs, events, and social activism.',
  '/about'
);

export default function AboutPage() {
  return <AboutMemoryMakersView />;
}
