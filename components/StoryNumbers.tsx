'use client';

import { useEffect, useRef, useState } from 'react';

const STORY_METRICS = [
  { label: 'Celebrations', value: 1100 },
  { label: 'Gifts', value: 5000 },
  { label: 'Places', value: 120 },
  { label: 'Years', value: 17 },
];

export default function StoryNumbers() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [displayValues, setDisplayValues] = useState(
    STORY_METRICS.map(({ value }) => value)
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotionPreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updateMotionPreference();
    motionPreference.addEventListener('change', updateMotionPreference);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(section);

    return () => {
      motionPreference.removeEventListener('change', updateMotionPreference);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!hasEnteredView || prefersReducedMotion) return;

    const duration = 1600;
    let frameId = 0;
    let startTime: number | undefined;

    const animate = (timestamp: number) => {
      startTime ??= timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      setDisplayValues(
        STORY_METRICS.map(({ value }) => Math.round(value * easedProgress))
      );

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [hasEnteredView, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="story-numbers-title"
      className="bg-primary px-5 py-16 text-inverse-on-surface sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px]">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-secondary-fixed-dim">
          Memory Makers, by the numbers
        </p>
        <h2
          id="story-numbers-title"
          className="mt-3 text-center font-serif text-3xl font-medium sm:text-4xl"
        >
          Our story in numbers
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-0 border-y border-primary-fixed/25 sm:grid-cols-4">
          {STORY_METRICS.map(({ label }, index) => (
            <div
              key={label}
              className="flex min-h-40 flex-col items-center justify-center border-b border-primary-fixed/25 px-4 py-8 text-center [&:nth-child(3)]:border-b-0 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
            >
              <span className="font-serif text-4xl text-inverse-on-surface">
                {(prefersReducedMotion
                  ? STORY_METRICS[index].value
                  : displayValues[index]
                )}+
              </span>
              <span className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-fixed-dim">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
