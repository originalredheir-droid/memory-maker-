import type { Metadata } from 'next';
import { SOCIAL_WORK_GALLERY } from '@/lib/division-data';

export const SOCIAL_WORK_CONTACT = {
  email: 'ngoshubhshreesrwasamiti@gmail.com',
  phone: '7000016941',
  address: 'Shree Krishna Housing Society, Chunabhatti, Kolar Road, Bhopal.',
  motto: 'Empowering People, Transforming Lives, Building a Better Society.',
};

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

export const REPORT_DOCUMENT_GROUPS = [
  {
    title: 'Annual reports',
    description: 'Year-wise organizational and programme summaries.',
    entries: ['Annual organizational report'],
  },
  {
    title: 'Audited financial statements',
    description: 'Financial statements and audit documents for the relevant years.',
    entries: ['Audited financial statement'],
  },
  {
    title: 'Activity reports',
    description: 'Records of activities and programme work.',
    entries: ['Activity report'],
  },
  {
    title: 'Registration certificates',
    description: 'Organization registration and related legal documents.',
    entries: ['Society registration certificate'],
  },
  {
    title: 'Tax-related certificates',
    description: 'Tax-related certificates, if held and verified.',
    entries: ['Organization PAN', '12A / 12AB', '80G'],
  },
  {
    title: 'CSR documentation',
    description: 'CSR-related documentation, if applicable and verified.',
    entries: ['CSR-1', 'NGO Darpan'],
  },
  {
    title: 'Organizational policies',
    description: 'Current policies approved for public sharing.',
    entries: ['Organizational policies'],
  },
];

export const DONATION_DOCUMENTS = [
  'Society Registration Certificate',
  'Organization PAN',
  '12A / 12AB',
  '80G',
  'CSR-1',
  'NGO Darpan',
  'FCRA (if applicable)',
];

export function createSocialWorkMetadata(title: string, description: string, path: string): Metadata {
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
      images: [
        {
          url: '/images/social-work/gallery/story-05.webp',
          width: 1200,
          height: 630,
          alt: 'Children take part in an education outreach activity.',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/images/social-work/gallery/story-05.webp'],
    },
  };
}
