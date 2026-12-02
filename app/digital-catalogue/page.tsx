import type { Metadata } from 'next';
import DigitalCatalogueView from '@/components/DigitalCatalogueView';

export const metadata: Metadata = {
  title: 'Digital Catalogue | Memory Makers',
  description: 'Browse the Memory Makers digital product catalogue.',
  alternates: { canonical: '/digital-catalogue' },
};

export default function DigitalCataloguePage() {
  return <DigitalCatalogueView />;
}
