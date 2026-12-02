import type { Metadata } from 'next';
import { SocialWorkView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'About Social Work | Memory Makers',
  description: 'Organisation information for the Social Work experience.',
  alternates: { canonical: '/social-work/about' },
};

export default function SocialWorkAboutPage() {
  return <SocialWorkView page="about" />;
}
