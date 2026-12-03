export interface EventGalleryItem {
  id: string;
  title: string;
  image: string;
  alt: string;
  eventType: string;
}

export const HOME_EVENT_IMAGE = {
  image: '/images/events/home-event-team.webp',
  alt: 'A group of people gathered onstage at an event programme.',
};

export const EVENT_HERO_IMAGE = {
  image: '/images/events/outdoor-stage.webp',
  alt: 'An outdoor event stage with lighting trusses and a large display.',
};

export const EVENT_GALLERY: EventGalleryItem[] = [
  {
    id: 'cultural-stage',
    title: 'A cultural programme on stage',
    image: '/images/events/cultural-stage.webp',
    alt: 'Performers and guests onstage during a cultural programme.',
    eventType: 'Cultural programme',
  },
  {
    id: 'conference-session',
    title: 'A conference session',
    image: '/images/events/conference-session.webp',
    alt: 'Speakers seated on a conference stage during a programme.',
    eventType: 'Conference',
  },
  {
    id: 'exhibition-floor',
    title: 'An exhibition floor',
    image: '/images/events/exhibition-floor.webp',
    alt: 'Visitors gather around a vehicle display at an indoor exhibition.',
    eventType: 'Exhibition',
  },
  {
    id: 'balloon-festival',
    title: 'A hot-air balloon at an outdoor event',
    image: '/images/events/balloon-festival.webp',
    alt: 'A hot-air balloon rises above a temporary outdoor event site.',
    eventType: 'Outdoor event',
  },
  {
    id: 'wedding-canopy',
    title: 'A wedding ceremony setting',
    image: '/images/events/wedding-canopy.webp',
    alt: 'A floral canopy and ceremonial seating arranged outdoors.',
    eventType: 'Wedding',
  },
  {
    id: 'opening-ceremony',
    title: 'An opening ceremony',
    image: '/images/events/opening-ceremony.webp',
    alt: 'Guests take part in a ceremonial lamp lighting onstage.',
    eventType: 'Ceremony',
  },
  {
    id: 'outdoor-venue',
    title: 'An outdoor event venue',
    image: '/images/events/outdoor-venue.webp',
    alt: 'Temporary event tents and seating arranged beside an outdoor pool.',
    eventType: 'Venue setup',
  },
  {
    id: 'live-performance',
    title: 'A live performance',
    image: '/images/events/live-performance.webp',
    alt: 'A singer performs on a brightly lit event stage.',
    eventType: 'Live performance',
  },
];

export interface SocialWorkInitiative {
  id: string;
  title: string;
  summary: string;
}

export interface SocialWorkGalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export const SOCIAL_WORK_INITIATIVES: SocialWorkInitiative[] = [];
export const SOCIAL_WORK_GALLERY: SocialWorkGalleryItem[] = [];
