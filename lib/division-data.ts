export interface EventGalleryItem {
  id: string;
  image: string;
  alt: string;
  title: string;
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

const EVENT_GALLERY_TITLES: Record<string, string> = {
  'event-01': 'Tribal Village Performance – Hanumantiya',
  'event-02': 'Night Performance – Hanumantiya',
  'event-03': 'Hot Air Balloon Activities – Take Flight',
  'event-04': 'Tribal Stage Performance',
  'event-05': 'Jal Mahotsav Core Team',
  'event-06': 'Nayika Awards – Celebrating Excellence',
  'event-07': 'Youth Interaction – Fresh Perspectives',
  'event-08': 'College Event – Campus Moments',
  'event-09': 'Nayika Awards',
  'event-10': 'Wedding Canopy',
  'event-11': 'Pink Draped Wedding Canopy',
  'event-12': 'Colourful Traditional Ceiling Decoration',
  'event-13': 'Floral Hanging Lights & Wedding Decor',
  'event-14': 'Traditional Painted Wedding Courtyard',
  'event-15': 'Royal Wedding Carriage Decoration',
  'event-16': 'Floral Hanging Centrepiece Decoration',
  'event-17': 'Aerial View of Wedding Venue',
  'event-18': 'Traditional Painted Wedding Entrance',
  'event-19': 'Expo',
  'event-20': 'Jyotirmay Awards – A Night of Recognition',
  'event-21': 'Trade Fair – Discover Something New',
  'event-22': 'Jal Mahotsav Core Team',
  'event-23': 'Core Team – Behind the Scenes',
  'event-24': 'DB City Car Expo',
  'event-28': 'Jal Mahotsav Inauguration',
  'event-29': 'Minister Speech',
  'event-30': 'Inauguration Seminar',
  'event-31': 'Speech by CM Shivraj Singh Chouhan',
  'event-35': 'Jal Mahotsav – Tent Area',
  'event-36': 'Roadshow – Bringing People Together',
  'event-37': 'Shubh Shree Competition',
  'event-38': 'Shubh Shree – Final Stage',
  'event-added-01': 'Village Visit – Community Connections',
  'event-added-02': 'Shubh Shree Finale',
  'event-added-04': 'Shubh Shree Winner',
  'event-added-05': 'Holi Celebration – A Splash of Colour',
  'event-added-06': 'Food Zone – A Taste of the Event',
  'event-added-07': 'Shubh Shree Finale – Guest',
  'event-added-08': 'Shubh Shree Finalist from the UK',
  'event-added-09': 'Jal Mahotsav Logo',
  'event-added-10': 'Core Team – Event Highlights',
  'event-added-11': 'Jal Mahotsav – Aerial View',
  'event-added-13': 'Inauguration – The Grand Opening',
  'event-added-15': 'Exhibition Visit',
  'event-added-16': 'Singer Anand Milan – Live Performance',
  'event-added-17': 'Society Event – Coming Together',
  'event-added-18': 'Holi Celebration',
  'event-added-19': 'Samarpita Awards – Honouring Achievement',
};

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
      title: EVENT_GALLERY_TITLES[`event-${number}`],
    };
  }).filter((item) => !EXCLUDED_EVENT_GALLERY_IDS.has(item.id)),
  ...ADDITIONAL_EVENT_GALLERY_ALTS.map((alt, index) => {
    const number = String(index + 1).padStart(2, '0');
    return {
      id: `event-added-${number}`,
      image: `/images/events/gallery/event-added-${number}.webp`,
      alt,
      title: EVENT_GALLERY_TITLES[`event-added-${number}`],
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
      'Learning activities and support that help children build confidence and new skills.',
  },
  {
    id: 'women-empowerment',
    title: 'Women Empowerment',
    summary:
      'Creating opportunities for women through skill-building, awareness, and livelihood support.',
  },
  {
    id: 'community-development',
    title: 'Social Welfare & Community Development',
    summary:
      'Working with local people on outreach, awareness, health, and community welfare.',
  },
  {
    id: 'skill-development',
    title: 'Skill Development & Livelihood Promotion',
    summary:
      'Practical training and livelihood opportunities for people in the community.',
  },
  {
    id: 'institutional-projects',
    title: 'Government & Non-Government Projects',
    summary:
      'Taking part in social development work with government and non-government partners.',
  },
  {
    id: 'awareness-activities',
    title: 'Awareness & Social Activities',
    summary:
      'Community conversations, workshops, and activities that share useful information.',
  },
];

export const SOCIAL_WORK_GALLERY: SocialWorkGalleryItem[] = [
  {
    id: 'community-outreach-01',
    image: '/images/social-work/gallery/story-01.webp',
    alt: 'Neighbours gather during an outdoor community outreach activity.',
    caption: 'Neighbours gather during an outreach activity.',
  },
  {
    id: 'community-event-02',
    image: '/images/social-work/gallery/story-02.webp',
    alt: 'A mother and child at a community event.',
    caption: 'A family joins a community gathering.',
  },
  {
    id: 'community-event-03',
    image: '/images/social-work/gallery/story-03.webp',
    alt: 'Families gather around a child during a community celebration.',
    caption: 'Families come together for a celebration.',
  },
  {
    id: 'community-celebration-04',
    image: '/images/social-work/gallery/story-04.webp',
    alt: 'A child celebrates with neighbours gathered around a cake.',
    caption: 'A moment of celebration with the community.',
  },
  {
    id: 'learning-materials-05',
    image: '/images/social-work/gallery/story-05.webp',
    alt: 'Children receive books during an education outreach activity.',
    caption: 'Books are shared with children.',
  },
  {
    id: 'neighbourhood-outreach-06',
    image: '/images/social-work/gallery/story-06.webp',
    alt: 'Community members gather along a neighborhood street.',
    caption: 'Neighbours meet during a local outreach visit.',
  },
  {
    id: 'community-team-07',
    image: '/images/social-work/gallery/story-07.webp',
    alt: 'A group of community members stands together outdoors.',
    caption: 'Community members gather outdoors.',
  },
  {
    id: 'neighbourhood-visit-08',
    image: '/images/social-work/gallery/story-08.webp',
    alt: 'Women walk together through a neighborhood lane.',
    caption: 'A neighborhood visit with local women.',
  },
  {
    id: 'children-drawing-09',
    image: '/images/social-work/gallery/story-09.webp',
    alt: 'Children sit together and draw on paper.',
    caption: 'Children take part in a drawing activity.',
  },
  {
    id: 'children-learning-10',
    image: '/images/social-work/gallery/story-10.webp',
    alt: 'Children work on learning activities indoors.',
    caption: 'Children learn together indoors.',
  },
  {
    id: 'community-support-11',
    image: '/images/social-work/gallery/story-11.webp',
    alt: 'A woman shares items with a child and other community members.',
    caption: 'Community members share support with one another.',
  },
  {
    id: 'food-outreach-12',
    image: '/images/social-work/gallery/story-12.webp',
    alt: 'A woman carries a tray during an outdoor community activity.',
    caption: 'A volunteer carries a tray during an outreach activity.',
  },
  {
    id: 'meal-service-13',
    image: '/images/social-work/gallery/story-13.webp',
    alt: 'Volunteers prepare and serve meals indoors.',
    caption: 'Volunteers prepare food for sharing.',
  },
  {
    id: 'community-support-14',
    image: '/images/social-work/gallery/story-14.webp',
    alt: 'A woman hands an item to another community member outdoors.',
    caption: 'A neighbour shares support during an outdoor visit.',
  },
  {
    id: 'team-gathering-15',
    image: '/images/social-work/gallery/story-15.webp',
    alt: 'A group stands together at a community site.',
    caption: 'The group gathers after a community activity.',
  },
  {
    id: 'evening-outreach-16',
    image: '/images/social-work/gallery/story-16.webp',
    alt: 'A woman speaks with community members during an evening visit.',
    caption: 'A conversation during an evening outreach visit.',
  },
  {
    id: 'family-outreach-17',
    image: '/images/social-work/gallery/story-17.webp',
    alt: 'Children and adults gather during a community activity.',
    caption: 'Children and adults take part in a shared activity.',
  },
  {
    id: 'community-meeting-18',
    image: '/images/social-work/gallery/story-18.webp',
    alt: 'Community members sit together for an indoor meeting.',
    caption: 'Community members meet indoors.',
  },
  {
    id: 'outdoor-gathering-19',
    image: '/images/social-work/gallery/story-19.webp',
    alt: 'Families gather outdoors during a community activity.',
    caption: 'Families come together outdoors.',
  },
  {
    id: 'community-learning-20',
    image: '/images/social-work/gallery/story-20.webp',
    alt: 'Children and adults gather for a community learning activity.',
    caption: 'A learning activity brings children and adults together.',
  },
  {
    id: 'community-activity-22',
    image: '/images/social-work/gallery/story-22.webp',
    alt: 'Community members gather indoors during a shared activity.',
    caption: 'A shared activity with community members.',
  },
];
