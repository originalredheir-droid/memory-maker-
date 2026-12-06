import { EventsView } from '@/components/DivisionViews';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Events | Memory Makers',
  'Explore event planning and production by Memory Makers in Bhopal, from corporate gatherings to celebrations and live events.',
  '/events'
);

export default function EventsPage() {
  return <EventsView />;
}
