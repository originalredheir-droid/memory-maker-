import DigitalCatalogueView from '@/components/DigitalCatalogueView';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Digital Catalogue | Memory Makers',
  'Browse the Memory Makers digital catalogue for corporate gifts, souvenirs, and custom merchandise.',
  '/digital-catalogue'
);

export default function DigitalCataloguePage() {
  return <DigitalCatalogueView />;
}
