import type { Metadata } from 'next';
import { SocialWorkView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'Contact | Social Work | Memory Makers',
  description: 'Contact page for the Social Work experience.',
  alternates: { canonical: '/social-work/contact' },
};

export default function SocialWorkContactPage() {
  return <SocialWorkView page="contact" />;
}
