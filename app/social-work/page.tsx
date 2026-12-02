import type { Metadata } from 'next';
import { SocialWorkView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'Social Work | Memory Makers',
  description: 'The dedicated Social Work experience from Memory Makers.',
  alternates: { canonical: '/social-work' },
};

export default function SocialWorkHomePage() {
  return <SocialWorkView page="home" />;
}
