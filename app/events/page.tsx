import { EventsView } from '@/components/DivisionViews';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Event Planning & Production in Bhopal | Memory Makers',
  'Explore Memory Makers event planning and production in Bhopal, from corporate gatherings and cultural programmes to celebrations and live events.',
  '/events'
);

export default function EventsPage() {
  return <EventsView />;
}
