import type { Metadata } from 'next';
import ParentHomeView from '@/components/ParentHomeView';

export const metadata: Metadata = {
  title: 'Memory Makers | Souvenirs, Events & Social Work',
  description:
    'Discover the Souvenirs, Events, and Social Work divisions of Memory Makers.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return <ParentHomeView />;
}
