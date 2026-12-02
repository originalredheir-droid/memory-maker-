import type { Metadata } from 'next';
import { AboutMemoryMakersView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'About Memory Makers',
  description:
    'Learn about the three divisions represented on the Memory Makers website.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <AboutMemoryMakersView />;
}
