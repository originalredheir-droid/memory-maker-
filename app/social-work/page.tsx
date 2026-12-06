import type { Metadata } from 'next';
import { SocialWorkView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'Shubh Shree Seva Samiti | Social Work | Memory Makers',
  description:
    'Learn about Shubh Shree Seva Samiti’s work in education, women’s empowerment, community development, and social welfare.',
  alternates: { canonical: '/social-work' },
};

export default function SocialWorkHomePage() {
  return <SocialWorkView page="home" />;
}
