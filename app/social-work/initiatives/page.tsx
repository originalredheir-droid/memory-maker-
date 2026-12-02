import type { Metadata } from 'next';
import { SocialWorkView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'Initiatives | Social Work | Memory Makers',
  description: 'Verified initiative information for the Social Work division.',
  alternates: { canonical: '/social-work/initiatives' },
};

export default function SocialWorkInitiativesPage() {
  return <SocialWorkView page="initiatives" />;
}
