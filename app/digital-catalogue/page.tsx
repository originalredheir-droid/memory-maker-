import DigitalCatalogueView from '@/components/DigitalCatalogueView';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Corporate Gifts Catalogue | Memory Makers',
  'Browse the Memory Makers digital catalogue for corporate gifts, custom souvenirs, and branded merchandise.',
  '/digital-catalogue'
);

export default function DigitalCataloguePage() {
  return <DigitalCatalogueView />;
}
