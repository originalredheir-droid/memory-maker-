'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HOME_EVENT_IMAGE } from '@/lib/division-data';
import SiteImage from '@/components/SiteImage';

const SLIDES = [
  {
    image: '/images/home/hero-gifting.webp',
    alt: 'A curated Memory Makers gift set arranged with a tote, notebook, mug, and gift boxes.',
    imagePosition: 'object-[65%_center] sm:object-center',
  },
  {
    image: HOME_EVENT_IMAGE.image,
    alt: HOME_EVENT_IMAGE.alt,
    imagePosition: 'object-center',
  },
];

export default function HomeHeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [autoRotateEnabled, setAutoRotateEnabled] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setAutoRotateEnabled(!preference.matches);

    updatePreference();
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (!autoRotateEnabled || isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % SLIDES.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, [activeIndex, autoRotateEnabled, isPaused]);

  const showPrevious = () =>
    setActiveIndex((index) => (index - 1 + SLIDES.length) % SLIDES.length);
  const showNext = () => setActiveIndex((index) => (index + 1) % SLIDES.length);

  return (
    <section
      role="region"
      aria-label="Memory Makers highlights"
      aria-roledescription="carousel"
      className="relative isolate min-h-[560px] overflow-hidden bg-inverse-surface sm:min-h-[640px]"
    >
      {SLIDES.map((slide, index) => (
        <div
          key={slide.image}
          aria-hidden={activeIndex !== index}
          className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${
            activeIndex === index ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <SiteImage
            src={slide.image}
            alt={slide.alt}
            sizes="100vw"
            priority={index === 0}
            className={`object-cover ${slide.imagePosition}`}
          />
        </div>
      ))}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-inverse-surface/90 via-inverse-surface/65 to-inverse-surface/15"
      />
      <div className="relative mx-auto flex min-h-[560px] max-w-[1360px] items-center px-5 py-16 pb-24 sm:min-h-[640px] sm:px-10 sm:py-16 lg:px-12">
        <div className="max-w-3xl text-inverse-on-surface">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-secondary-fixed-dim">
            <span className="h-px w-10 bg-brand-gold" />
            Memory Makers
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Souvenirs for every{' '}
            <span className="italic text-secondary-fixed-dim">Moment.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-inverse-on-surface/90">
            One name, three ways to make moments matter: Souvenirs, Events,
            and Social Work.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 rounded-sm bg-secondary-fixed-dim px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary-fixed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-fixed-dim"
            >
              Explore Events <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/souvenirs"
              className="inline-flex items-center gap-2 rounded-sm border border-inverse-on-surface/60 bg-inverse-surface/25 px-6 py-3 text-sm font-semibold text-inverse-on-surface transition-colors hover:bg-inverse-surface/55 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-fixed-dim"
            >
              Explore Souvenirs
            </Link>
          </div>
        </div>
      </div>
      <div
        role="group"
        className="absolute bottom-4 right-4 flex items-center gap-1 rounded-sm bg-inverse-surface/80 p-1 text-inverse-on-surface backdrop-blur-sm sm:bottom-6 sm:right-6"
        aria-label="Carousel controls"
      >
        <button
          type="button"
          onClick={showPrevious}
          aria-label="Show previous slide"
          className="flex h-10 w-10 items-center justify-center rounded-sm transition-colors hover:bg-inverse-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary-fixed-dim"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="min-w-12 text-center text-xs tabular-nums" aria-hidden="true">
          {String(activeIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={showNext}
          aria-label="Show next slide"
          className="flex h-10 w-10 items-center justify-center rounded-sm transition-colors hover:bg-inverse-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary-fixed-dim"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        {autoRotateEnabled && (
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? 'Play automatic slides' : 'Pause automatic slides'}
            className="flex h-10 w-10 items-center justify-center rounded-sm transition-colors hover:bg-inverse-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-secondary-fixed-dim"
          >
            {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          </button>
        )}
      </div>
    </section>
  );
}
