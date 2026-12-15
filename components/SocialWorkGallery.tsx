'use client';

import Image from 'next/image';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SOCIAL_WORK_GALLERY } from '@/lib/division-data';

const GALLERY_CATEGORY_BY_ID: Record<string, string> = {
  'learning-materials-05': 'Education',
  'children-drawing-09': 'Education',
  'children-learning-10': 'Education',
  'community-learning-20': 'Education',
  'neighbourhood-visit-08': 'Women & community',
  'community-support-11': 'Women & community',
  'community-support-14': 'Women & community',
};

const FILTERS = ['All', 'Education', 'Women & community', 'Community activities'];

export default function SocialWorkGallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visibleItems = useMemo(
    () =>
      SOCIAL_WORK_GALLERY.filter((item) => {
        if (activeFilter === 'All') return true;
        const category = GALLERY_CATEGORY_BY_ID[item.id] ?? 'Community activities';
        return category === activeFilter;
      }),
    [activeFilter]
  );
  const selectedItem =
    selectedIndex === null ? null : visibleItems[selectedIndex] ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedItem && !dialog.open) dialog.showModal();
    if (!selectedItem && dialog.open) dialog.close();
  }, [selectedItem]);

  const moveSelection = (direction: -1 | 1) => {
    if (selectedIndex === null || visibleItems.length < 2) return;
    setSelectedIndex(
      (selectedIndex + direction + visibleItems.length) % visibleItems.length
    );
  };

  return (
    <>
      <section className="bg-[#DDAF8D] px-6 py-12 text-[#22342A] sm:px-10 sm:py-16">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#354B2F]">
            Shubh Shree Seva Samiti
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
            Community photo stories
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#435447]">
            Photographs from the people, places, and activities connected to
            the Samiti&apos;s community work.
          </p>
        </div>
      </section>

      <section
        aria-label="Photo gallery"
        className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14"
      >
        <div className="mb-7 flex flex-wrap gap-2" aria-label="Filter photos">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => {
                setSelectedIndex(null);
                setActiveFilter(filter);
              }}
              className={`border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F] ${
                activeFilter === filter
                  ? 'border-[#354B2F] bg-[#354B2F] text-white'
                  : 'border-[#53694F]/40 bg-[#F1E9D5] text-[#22342A] hover:bg-[#B8CDAE]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, index) => (
            <figure
              key={item.id}
              className="overflow-hidden border border-[#53694F]/25 bg-[#F1E9D5]"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View photo: ${item.caption}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden bg-[#B8CDAE] text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-[#354B2F]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </button>
              <figcaption className="p-4 text-sm leading-relaxed text-[#435447]">
                <span className="block font-medium text-[#22342A]">{item.caption}</span>
                <span className="mt-1 block text-xs text-[#495A49]">
                  {GALLERY_CATEGORY_BY_ID[item.id] ?? 'Community activities'}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <dialog
        ref={dialogRef}
        aria-label="Photo viewer"
        onClose={() => setSelectedIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto max-h-[92vh] w-[min(94vw,1100px)] max-w-none border border-[#53694F]/45 bg-[#F2E9D7] p-4 text-[#22342A] shadow-2xl backdrop:bg-[#16241C]/80 sm:p-6"
      >
        {selectedItem && (
          <div className="grid gap-4">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm leading-relaxed">{selectedItem.caption}</p>
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                className="shrink-0 border border-[#53694F]/50 px-3 py-2 text-sm font-semibold hover:bg-[#B8CDAE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
              >
                Close
              </button>
            </div>
            <div className="relative h-[min(68vh,720px)] bg-[#B8CDAE]">
              <Image
                src={selectedItem.image}
                alt={selectedItem.alt}
                fill
                sizes="94vw"
                className="object-contain"
              />
            </div>
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => moveSelection(-1)}
                disabled={visibleItems.length < 2}
                className="border border-[#53694F]/50 px-4 py-2 text-sm font-semibold hover:bg-[#B8CDAE] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
              >
                Previous photo
              </button>
              <p className="text-xs text-[#435447]">
                {selectedIndex !== null ? selectedIndex + 1 : 0} of {visibleItems.length}
              </p>
              <button
                type="button"
                onClick={() => moveSelection(1)}
                disabled={visibleItems.length < 2}
                className="border border-[#53694F]/50 px-4 py-2 text-sm font-semibold hover:bg-[#B8CDAE] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
              >
                Next photo
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
