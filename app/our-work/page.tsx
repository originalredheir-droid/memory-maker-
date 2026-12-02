import type { Metadata } from 'next';
import OurWorkView from '@/components/OurWorkView';

export const metadata: Metadata = {
  title: 'Our Work | Memory Makers',
  description: 'Explore work presented by Memory Makers.',
  alternates: { canonical: '/our-work' },
};

export default function OurWorkPage() {
  return <OurWorkView />;
}
