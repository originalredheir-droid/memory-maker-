import type { Metadata } from 'next';
import { SOCIAL_WORK_GALLERY } from '@/lib/division-data';

export const SOCIAL_WORK_CONTACT = {
  email: 'ngoshubhshreesrwasamiti@gmail.com',
  phone: '7000016941',
  address: 'Shree Krishna Housing Society, Chunabhatti, Kolar Road, Bhopal.',
  motto: 'Empowering People, Transforming Lives, Building a Better Society.',
};

const SOCIAL_WORK_WHATSAPP_MESSAGE =
  'Hello, I would like to enquire about Shubh Shree Seva Samiti’s work and initiatives.';

export const SOCIAL_WORK_WHATSAPP_HREF = `https://wa.me/91${SOCIAL_WORK_CONTACT.phone}?text=${encodeURIComponent(SOCIAL_WORK_WHATSAPP_MESSAGE)}`;

export const SOCIAL_WORK_UPCOMING_INITIATIVES = [
  {
    id: 'menstrual-health-rural-women-empowerment',
    title: 'Menstrual Hygiene Awareness & Rural Women Empowerment Project',
    description:
      'An upcoming community initiative focused on respectful conversations about menstrual health and access to clear, reliable hygiene information. It aims to support dignity, confidence, and informed choices while encouraging the participation and empowerment of women in rural communities.',
    focusAreas: [
      'Menstrual health and hygiene awareness',
      'Dignity, confidence, and informed conversations',
      'Rural women’s participation and empowerment',
    ],
  },
  {
    id: 'road-safety-traffic-awareness',
    title: 'Road Safety, Traffic Awareness & Anti-Drunk-Driving Campaign',
    description:
      'An upcoming public-awareness campaign encouraging responsible road use and safer choices. It will highlight traffic-rule awareness, alertness around other road users, and the serious risks of driving under the influence, with the aim of helping build a stronger shared culture of road safety.',
    focusAreas: [
      'Road safety and responsible road use',
      'Traffic awareness and consideration for others',
      'The dangers of driving under the influence',
    ],
  },
] as const;

export const SOCIAL_WORK_PROGRAM_DETAILS = [
  {
    id: 'child-education',
    title: 'Child Education & Development',
    introduction:
      'Promoting education, learning opportunities, awareness, and holistic development for children, especially those from underprivileged backgrounds.',
    objectives: [
      'Encourage access to learning opportunities.',
      'Support children’s confidence and holistic development.',
      'Promote awareness of the value of education.',
    ],
    activities: [
      'Educational and learning activities.',
      'Sharing learning materials and information.',
      'Community engagement around children’s development.',
    ],
    image: SOCIAL_WORK_GALLERY[4],
  },
  {
    id: 'women-empowerment',
    title: 'Women Empowerment',
    introduction:
      'Supporting women through skill development, vocational training, awareness, livelihood opportunities, and initiatives that encourage financial independence and self-reliance.',
    objectives: [
      'Encourage women’s skills and self-reliance.',
      'Share information about livelihood opportunities.',
      'Support participation in community life.',
    ],
    activities: [
      'Skill-building and vocational learning.',
      'Awareness programmes and community conversations.',
      'Information about livelihood opportunities.',
    ],
    image: SOCIAL_WORK_GALLERY[7],
  },
  {
    id: 'community-development',
    title: 'Social Welfare & Community Development',
    introduction:
      'Organizing social awareness campaigns, community outreach, health and hygiene awareness activities, and initiatives focused on the welfare of society.',
    objectives: [
      'Encourage community participation and mutual support.',
      'Promote awareness of health and hygiene.',
      'Support social welfare through community outreach.',
    ],
    activities: [
      'Community outreach and engagement.',
      'Social awareness activities.',
      'Health and hygiene awareness.',
    ],
    image: SOCIAL_WORK_GALLERY[12],
  },
  {
    id: 'skill-development',
    title: 'Skill Development & Livelihood Promotion',
    introduction:
      'Encouraging skill enhancement, vocational education, employment-oriented training, and opportunities for sustainable livelihoods.',
    objectives: [
      'Encourage practical and vocational learning.',
      'Promote employment-oriented skills.',
      'Support pathways towards sustainable livelihoods.',
    ],
    activities: [
      'Skill-enhancement activities.',
      'Vocational education and training initiatives.',
      'Sharing information about livelihood opportunities.',
    ],
    image: SOCIAL_WORK_GALLERY[9],
  },
  {
    id: 'institutional-projects',
    title: 'Government & Non-Government Projects',
    introduction:
      'The organization profile describes participation in government and non-government tenders, institutional projects, social development assignments, welfare schemes, and community-based initiatives.',
    objectives: [
      'Contribute to social development assignments.',
      'Support community-based initiatives.',
      'Engage with institutional opportunities where appropriate.',
    ],
    activities: [
      'Participation in tenders and institutional projects.',
      'Community-based social development activities.',
      'Engagement around welfare schemes.',
    ],
    image: SOCIAL_WORK_GALLERY[14],
  },
  {
    id: 'awareness-activities',
    title: 'Awareness & Social Activities',
    introduction:
      'Conducting social campaigns, educational activities, workshops, seminars, and community engagement to promote awareness and positive social change.',
    objectives: [
      'Share useful information with community members.',
      'Encourage informed participation and dialogue.',
      'Promote awareness and positive social change.',
    ],
    activities: [
      'Social campaigns and educational activities.',
      'Workshops, seminars, and community conversations.',
      'Community engagement activities.',
    ],
    image: SOCIAL_WORK_GALLERY[17],
  },
] as const;

export interface SocialWorkShareImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

export const SOCIAL_WORK_SHARE_IMAGES = {
  home: {
    url: '/images/social-work/gallery/story-05.webp',
    width: 1170,
    height: 895,
    alt: 'Children receive books during an education outreach activity.',
  },
  about: {
    url: '/images/social-work/gallery/story-02.webp',
    width: 1170,
    height: 754,
    alt: 'A woman holds a child during a community event.',
  },
  programs: {
    url: '/images/social-work/gallery/story-05.webp',
    width: 1170,
    height: 895,
    alt: 'Children receive books during an education outreach activity.',
  },
  gallery: {
    url: '/images/social-work/gallery/story-11.webp',
    width: 1170,
    height: 848,
    alt: 'Community members share support during an outreach activity.',
  },
  partnerships: {
    url: '/images/social-work/gallery/story-11.webp',
    width: 1170,
    height: 848,
    alt: 'Community members share support during an outreach activity.',
  },
} satisfies Record<string, SocialWorkShareImage>;

export function createSocialWorkMetadata(
  title: string,
  description: string,
  path: string,
  image: SocialWorkShareImage
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Shubh Shree Seva Samiti',
      type: 'website',
      locale: 'en_IN',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}
