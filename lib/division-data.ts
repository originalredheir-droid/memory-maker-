export interface EventGalleryItem {
  id: string;
  image: string;
  alt: string;
}

export const HOME_EVENT_IMAGE = {
  image: '/images/events/home-event-dsc-1451.webp',
  alt: 'Event participants pose together in front of a decorated stage.',
};

export const EVENT_HERO_IMAGE = {
  image: '/images/events/outdoor-stage.webp',
  alt: 'An outdoor event stage with lighting trusses and a large display.',
};

const EVENT_GALLERY_ALTS = [
  'Folk dancers perform at an outdoor cultural event.',
  'An audience gathers at an evening event.',
  'A hot-air balloon glows at an outdoor night event.',
  'A colorful stage illuminated for an evening programme.',
  'Guests pose together on a decorated event stage.',
  'A guest receives recognition at a formal event.',
  'A speaker presents to an event audience.',
  'Attendees gather for a group photo at an event.',
  'Guests stand together at an evening celebration.',
  'An outdoor wedding ceremony setup with canopy seating.',
  'Pink floral decor arranged for a wedding celebration.',
  'Colorful fabric and floral decor at a celebration.',
  'An illuminated decorative installation at an evening event.',
  'Outdoor festival installations viewed from above.',
  'A decorated procession vehicle at a night event.',
  'Illuminated decor at an evening celebration.',
  'Aerial view of an outdoor event site.',
  'Decorated entrance structures at an outdoor celebration.',
  'Visitors gather at an indoor exhibition display.',
  'A conference stage with a presentation screen.',
  'An exhibition booth inside a convention hall.',
  'Event participants pose for a group photograph.',
  'Conference attendees gather onstage for a group photograph.',
  'Vehicles displayed at an indoor expo.',
  'Visitors gather around an event display.',
  'Attendees stand onstage at a conference.',
  'Guests take part in a stage ceremony.',
  'Participants gather during an event programme.',
  'A speaker addresses an audience from the stage.',
  'An audience attends a conference session.',
  'A speaker presents at a conference event.',
  'A hot-air balloon at an outdoor festival.',
  'A concert stage with colorful evening lighting.',
  'Guests attend a cultural programme onstage.',
  'A hot-air balloon rises at an outdoor event.',
  'A crowd gathers along a route during an event.',
  'A large outdoor event stage and venue.',
  'Audience members watch a live event onstage.',
  'Performers sing on a brightly lit stage.',
  'Guests attend an evening event gathering.',
];

export const EVENT_GALLERY: EventGalleryItem[] = EVENT_GALLERY_ALTS.map(
  (alt, index) => {
    const number = String(index + 1).padStart(2, '0');
    return {
      id: `event-${number}`,
      image: `/images/events/gallery/event-${number}.webp`,
      alt,
    };
  }
);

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
