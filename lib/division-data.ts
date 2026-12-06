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
  image: '/images/events/event-hero-mg-1861.webp',
  alt: 'An illuminated event stage at night with the audience in the foreground.',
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

// These optimized gallery assets correspond to the source photos requested for removal.
const EXCLUDED_EVENT_GALLERY_IDS = new Set([
  'event-25',
  'event-26',
  'event-27',
  'event-32',
  'event-33',
  'event-34',
  'event-39',
  'event-40',
  'event-added-03',
  'event-added-12',
  'event-added-14',
]);

const ADDITIONAL_EVENT_GALLERY_ALTS = [
  'Event participants meet beneath an outdoor canopy.',
  'Guests celebrate together at an evening event.',
  'A brightly lit decorative stage at a nighttime event.',
  'Event organizers hold a presentation cheque onstage.',
  'A colorful fabric canopy decorates an outdoor event.',
  'Illuminated tents line an outdoor venue at night.',
  'A formally dressed guest sits among the event audience.',
  'A vocalist performs under colorful stage lighting.',
  'An illuminated Mahotsav sign marks an event venue.',
  'Attendees pose outdoors in front of an event sign.',
  'Aerial view of a large event venue and its tented grounds.',
  'A speaker addresses an audience from a lit podium.',
  'Event participants pose onstage beside a presentation display.',
  'Attendees pose together for a group photograph at an event.',
  'Guests gather at a decorated indoor event reception.',
  'A speaker presents at an industry event with attendees onstage.',
  'Attendees pose for a photograph in front of an event banner.',
  'Attendees celebrate at an outdoor color festival.',
  'Musicians perform onstage at an evening event.',
];

export const EVENT_GALLERY: EventGalleryItem[] = [
  ...EVENT_GALLERY_ALTS.map((alt, index) => {
    const number = String(index + 1).padStart(2, '0');
    return {
      id: `event-${number}`,
      image: `/images/events/gallery/event-${number}.webp`,
      alt,
    };
  }).filter((item) => !EXCLUDED_EVENT_GALLERY_IDS.has(item.id)),
  ...ADDITIONAL_EVENT_GALLERY_ALTS.map((alt, index) => {
    const number = String(index + 1).padStart(2, '0');
    return {
      id: `event-added-${number}`,
      image: `/images/events/gallery/event-added-${number}.webp`,
      alt,
    };
  }).filter((item) => !EXCLUDED_EVENT_GALLERY_IDS.has(item.id)),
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

export const SOCIAL_WORK_INITIATIVES: SocialWorkInitiative[] = [
  {
    id: 'child-education',
    title: 'Child Education & Development',
    summary:
      'Promoting quality education, learning opportunities, awareness, and holistic development for children, especially those from underprivileged backgrounds.',
  },
  {
    id: 'women-empowerment',
    title: 'Women Empowerment',
    summary:
      'Supporting skill development, vocational training, awareness, livelihood opportunities, and financial independence for women.',
  },
  {
    id: 'community-development',
    title: 'Social Welfare & Community Development',
    summary:
      'Organizing social awareness campaigns, community outreach, health and hygiene activities, and initiatives focused on community welfare.',
  },
  {
    id: 'skill-development',
    title: 'Skill Development & Livelihood Promotion',
    summary:
      'Encouraging skill enhancement, vocational education, employment-oriented training, and sustainable livelihoods.',
  },
  {
    id: 'institutional-projects',
    title: 'Government & Non-Government Projects',
    summary:
      'Participating in institutional projects, social development assignments, welfare schemes, and government and non-government tenders.',
  },
  {
    id: 'awareness-activities',
    title: 'Awareness & Social Activities',
    summary:
      'Conducting social campaigns, educational activities, workshops, seminars, and community engagement to promote awareness.',
  },
];
export const SOCIAL_WORK_GALLERY: SocialWorkGalleryItem[] = [];
