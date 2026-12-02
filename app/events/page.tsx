import type { Metadata } from 'next';
import { EventsView } from '@/components/DivisionViews';

export const metadata: Metadata = {
  title: 'Events | Memory Makers',
  description:
    'Explore the Events division of Memory Makers and its event categories.',
  alternates: { canonical: '/events' },
};

export default function EventsPage() {
  return <EventsView />;
}
