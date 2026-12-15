'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { ArrowRight } from 'lucide-react';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(onChange: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener('change', onChange);
  return () => mediaQuery.removeEventListener('change', onChange);
}

function getMotionPreference() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

const HERO_STORIES = [
  {
    image: '/images/social-work/gallery/story-05.webp',
    alt: 'Children receive books during an education outreach activity.',
    label: 'Child education & development',
    title: 'Showing up for our community.',
    description:
      'Education, outreach, and social welfare—built around people. The Samiti’s profile describes learning opportunities and holistic development for children.',
  },
  {
    image: '/images/social-work/gallery/story-08.webp',
    alt: 'Women walk together through a neighborhood lane.',
    label: 'Women empowerment',
    title: 'Creating space for opportunity.',
    description:
      'The organization describes work in skill development, vocational training, awareness, and livelihood opportunities for women.',
  },
  {
    image: '/images/social-work/gallery/story-13.webp',
    alt: 'Volunteers prepare and serve meals indoors.',
    label: 'Social welfare & community development',
    title: 'Care grows through community.',
    description:
      'Community outreach, social awareness, and health and hygiene awareness are among the areas outlined in the supplied profile.',
  },
  {
    image: '/images/social-work/gallery/story-17.webp',
    alt: 'Children and adults gather during a community activity.',
    label: 'Community participation',
    title: 'Working towards a better society.',
    description:
      'The Samiti’s stated vision is an educated, healthy, empowered, and self-reliant society where people can live with dignity.',
  },
];

export default function SocialWorkHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    getMotionPreference,
    () => false
  );
  const rotationActive = !prefersReducedMotion;
  const activeStory = HERO_STORIES[activeIndex];

  useEffect(() => {
    if (!rotationActive) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % HERO_STORIES.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [rotationActive]);

  return (
    <section
      aria-label="Stories from Shubh Shree Seva Samiti"
      aria-roledescription="carousel"
      className="relative isolate min-h-[560px] overflow-hidden bg-[#13271D] text-[#FFF9EC] sm:min-h-[620px] lg:min-h-[680px]"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_STORIES.map((story, index) => (
          <Image
            key={story.image}
            src={story.image}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
              activeIndex === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2117]/95 via-[#152B20]/75 to-[#12251A]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2117]/75 via-transparent to-[#0F2117]/10" />
      </div>

      <div
        className="relative mx-auto flex min-h-[560px] max-w-[1320px] flex-col justify-center px-5 py-14 sm:min-h-[620px] sm:px-10 lg:min-h-[680px]"
        aria-live={rotationActive ? 'off' : 'polite'}
        aria-atomic="true"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D8A478] sm:text-sm">
            Shubh Shree Seva Samiti · Bhopal
          </p>
          <p className="mt-5 text-sm font-semibold text-[#F4E4C9]">
            {activeStory.label}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.08] text-[#FFF9EC] sm:text-6xl lg:text-7xl">
            {activeStory.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#F1E9D8] sm:text-lg">
            {activeStory.description}
          </p>
          <p className="mt-4 text-sm font-medium text-[#D8A478]">
            11 years of social service, as stated in the supplied organization profile.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/social-work/programs"
              className="inline-flex items-center gap-2 bg-[#AFC292] px-5 py-3 text-sm font-semibold text-[#1B2F22] transition-colors hover:bg-[#C1D2AA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF9EC]"
            >
              Explore our programs <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/social-work/donate-and-partner"
              className="inline-flex items-center gap-2 border border-[#F1E9D8]/70 px-5 py-3 text-sm font-semibold text-[#FFF9EC] transition-colors hover:bg-[#FFF9EC]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF9EC]"
            >
              Donate &amp; Partner
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
