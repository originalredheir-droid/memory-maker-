import { SOCIAL_WORK_CONTACT } from '@/lib/social-work-content';

const socialOrganization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://memorymakers.solutions/social-work#organization',
  name: 'Shubh Shree Seva Samiti',
  description:
    'A social welfare organization working towards education, empowerment, community development, and social welfare initiatives in Bhopal.',
  url: 'https://memorymakers.solutions/social-work',
  logo: 'https://memorymakers.solutions/images/social-work/shubh-shree-seva-samiti.webp',
  email: SOCIAL_WORK_CONTACT.email,
  telephone: `+91-${SOCIAL_WORK_CONTACT.phone}`,
  founder: {
    '@type': 'Person',
    name: 'Rashmi Pandey',
    honorificPrefix: 'Smt.',
  },
  employee: {
    '@type': 'Person',
    name: 'Alpana Sharma',
    jobTitle: 'Program Director – Initiatives',
  },
  areaServed: {
    '@type': 'City',
    name: 'Bhopal',
  },
  knowsAbout: [
    'Child education and development',
    'Women’s empowerment and health',
    'Community welfare',
    'Skill development',
    'Social awareness',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shree Krishna Housing Society, Chunabhatti, Kolar Road',
    addressLocality: 'Bhopal',
    addressRegion: 'Madhya Pradesh',
    addressCountry: 'IN',
  },
};

export default function SocialWorkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(socialOrganization).replace(/</g, '\\u003c'),
        }}
      />
      {children}
    </>
  );
}
