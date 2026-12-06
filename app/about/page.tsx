import type { Metadata } from 'next';
import { AboutMemoryMakersView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'About Memory Makers',
  description:
    'Discover the story behind Memory Makers, with details about souvenirs and events.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return <AboutMemoryMakersView />;
}
