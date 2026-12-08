import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';
import SiteImage from '@/components/SiteImage';
import TrustedBrands from '@/components/TrustedBrands';
import {
  EVENT_HERO_IMAGE,
  EVENT_GALLERY,
  SOCIAL_WORK_INITIATIVES,
  SOCIAL_WORK_GALLERY,
} from '@/lib/division-data';

const SOCIAL_WORK_LOGO = '/images/social-work/shubh-shree-seva-samiti.svg';
const FEATURED_SOCIAL_WORK_AREAS = SOCIAL_WORK_INITIATIVES.slice(0, 4);
const MORE_SOCIAL_WORK_AREAS = SOCIAL_WORK_INITIATIVES.slice(4);
const SOCIAL_WORK_MOMENTS = SOCIAL_WORK_GALLERY.filter((item) =>
  ['children-drawing-09', 'meal-service-13', 'family-outreach-17'].includes(item.id)
);

export function AboutMemoryMakersView() {
  return (
    <div className="flex flex-col">
      <section className="bg-canvas-primary px-6 py-4">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-[1200px] items-center gap-2 text-xs font-medium text-text-secondary"
        >
          <Link href="/" className="transition-colors hover:text-primary">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="text-on-surface">About</span>
        </nav>
      </section>

      <section className="bg-canvas-secondary px-6 py-20 sm:px-10 sm:py-28">
        <div className="mx-auto max-w-[1100px] text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            About Memory Makers
          </p>
          <h1 className="mx-auto mt-6 max-w-5xl font-serif text-5xl font-medium leading-[1.08] text-on-surface sm:text-6xl lg:text-7xl">
            A beautiful way to make every moment memorable.
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-text-secondary sm:text-xl">
            We capture special moments, create beautiful experiences, and turn
            them into memories to cherish.
          </p>
          <div aria-hidden="true" className="mx-auto mt-10 h-px w-20 bg-brand-pink" />
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <header>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
              Our story
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-on-surface sm:text-5xl">
              Every moment has its own charm.
            </h2>
          </header>
          <div className="space-y-5 text-lg leading-relaxed text-text-secondary">
            <p>
              Memory Makers is all about capturing special moments, creating
              beautiful experiences, and turning every little moment into a
              lifelong memory.
            </p>
            <p>
              We believe every memory holds a special emotion. We bring people
              together through creativity, happiness, and meaningful
              experiences.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border-subtle bg-canvas-secondary px-6 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
              Souvenirs &amp; gifts
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-on-surface sm:text-5xl">
              Keep a little piece of the moment.
            </h2>
            <p className="mt-5 leading-relaxed text-text-secondary">
              Alongside creating memorable experiences, we offer souvenirs,
              personalized gifts, and customized gift items. Made to hold onto
              a special memory, each keepsake can be a symbol of love, care,
              and togetherness.
            </p>
            <Link
              href="/souvenirs"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-brand-pink"
            >
              Explore the Souvenirs catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex flex-col justify-center border-l-2 border-brand-pink py-2 pl-6 sm:pl-10">
            <p className="font-serif text-3xl leading-snug text-on-surface sm:text-4xl">
              “Because moments may pass, but memories and the gifts that remind
              us of them last forever.”
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-text-secondary">
              A belief we share
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
                Events
              </p>
              <h2 className="mt-4 font-serif text-4xl font-medium leading-tight text-on-surface sm:text-5xl">
                Gather, celebrate, remember.
              </h2>
            </header>
            <div>
              <p className="text-lg leading-relaxed text-text-secondary">
                Every event is an opportunity to bring people together through
                creativity and shared experiences. Our event collection captures
                celebrations, cultural programmes, conferences, and live
                performances.
              </p>
              <Link
                href="/events"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-brand-pink"
              >
                Explore event moments <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TrustedBrands />

      <section className="bg-primary px-6 py-14 text-center text-on-primary sm:px-10 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-fixed-dim">
            Our vision
          </p>
          <p className="mt-4 font-serif text-3xl font-medium leading-snug sm:text-4xl">
            To turn memories into beautiful keepsakes people can cherish
            forever.
          </p>
        </div>
      </section>
    </div>
  );
}

export function EventsView() {
  return (
    <div className="flex flex-col">
      <section
        aria-label="Events"
        className="relative isolate h-[55vh] min-h-[360px] max-h-[720px] overflow-hidden bg-inverse-surface"
      >
        <div className="absolute inset-0">
          <SiteImage
            src={EVENT_HERO_IMAGE.image}
            alt={EVENT_HERO_IMAGE.alt}
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-inverse-surface/70 via-inverse-surface/10 to-transparent"
        />
        <h1 className="relative mx-auto flex h-full max-w-[1360px] items-end px-5 pb-8 font-serif text-5xl font-medium text-inverse-on-surface sm:px-10 sm:pb-10 sm:text-7xl">
          Events
        </h1>
      </section>

      <section aria-label="Event photo gallery" className="w-full bg-canvas-primary">
        <div
          role="list"
          aria-label="Event photographs"
          className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          {EVENT_GALLERY.map((item) => (
            <div
              key={item.id}
              role="listitem"
              className="relative aspect-[4/3] overflow-hidden bg-canvas-secondary"
            >
              <SiteImage
                src={item.image}
                alt={item.alt}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export type SocialWorkPageName = 'home' | 'gallery';

export function SocialWorkView({ page }: { page: SocialWorkPageName }) {
  if (page === 'gallery') {
    return (
      <div className="flex flex-col bg-[#F6EEDD] text-[#354B3F]">
        <section className="bg-[#F1D9C6] px-6 py-12 text-[#354B3F] sm:px-10 sm:py-16">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#49643F]">
                Shubh Shree Seva Samiti
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
                Social Work Gallery
              </h1>
              <p className="mt-4 max-w-2xl leading-relaxed text-[#5B6257]">
                Photos from the people, places, and activities behind our community work.
              </p>
              <Link
                href="/social-work"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#49643F] transition-colors hover:text-[#354C31]"
              >
                Back to Social Work <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Image
              src={SOCIAL_WORK_LOGO}
              alt="Shubh Shree Seva Samiti logo"
              width={160}
              height={160}
              className="hidden h-32 w-32 bg-[#DDEAD8] object-contain p-2 sm:block"
            />
          </div>
        </section>
        <section className="mx-auto w-full max-w-[1200px] px-6 py-12 sm:py-16">
          {SOCIAL_WORK_GALLERY.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SOCIAL_WORK_GALLERY.map((item) => (
                <figure
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#71836E]/30 bg-[#F1EBDD] shadow-sm"
                >
                  <div className="relative aspect-[4/3] bg-[#DDEAD8]">
                    <SiteImage
                      src={item.image}
                      alt={item.alt}
                      className="object-contain"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <figcaption className="p-4 text-sm text-[#536153]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#71836E]/30 bg-[#DEEAF0] px-6 py-12 text-center shadow-sm sm:px-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F1D9C6] text-[#49643F]">
                <ImageIcon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-3xl font-medium text-[#354B3F]">
                Community photos will be added here
              </h2>
              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-[#536153]">
                Project photographs will be added here as they are shared. In
                the meantime, learn about the Samiti’s work and areas of focus.
              </p>
              <Link
                href="/social-work"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#49643F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#354C31]"
              >
                Explore our work <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-[#F6EEDD] text-[#354B3F]">
      <section className="bg-[#F1D9C6] px-5 py-10 sm:px-10 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          <div className="py-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#49643F]">
              Shubh Shree Seva Samiti · Bhopal
            </p>
            <h1 className="mt-4 max-w-xl font-serif text-4xl font-medium leading-tight text-[#354B3F] sm:text-6xl">
              Showing up for our community.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#5B6257] sm:text-lg">
              Education, outreach, and social welfare—built around people.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#focus-areas"
                className="inline-flex items-center gap-2 bg-[#49643F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#354C31]"
              >
                Explore our work <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/social-work/gallery"
                className="inline-flex items-center gap-2 border border-[#71836E]/45 px-5 py-3 text-sm font-semibold text-[#49643F] transition-colors hover:border-[#49643F] hover:text-[#354C31]"
              >
                Photo stories
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-[1.35fr_0.85fr] items-end gap-3 sm:gap-4">
            <figure className="relative aspect-[4/5] overflow-hidden bg-[#D5E4D2]">
              <SiteImage
                src="/images/social-work/gallery/story-05.webp"
                alt="Children receive books during an education outreach activity."
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 65vw, 40vw"
              />
            </figure>
            <figure className="relative mb-8 aspect-[3/4] overflow-hidden bg-[#D5E4D2] sm:mb-12">
              <SiteImage
                src="/images/social-work/gallery/story-02.webp"
                alt="A mother and child at a community event."
                className="object-cover"
                sizes="(max-width: 1024px) 40vw, 25vw"
              />
            </figure>
          </div>
        </div>
      </section>

      <section id="field-film" className="bg-[#DDEAD8] px-5 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] items-center gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
          <video
            className="aspect-video w-full bg-black"
            controls
            playsInline
            preload="none"
            poster="/images/social-work/gallery/story-01.webp"
            aria-label="Video from Shubh Shree Seva Samiti community work"
          >
            <source
              src="/videos/shubh-shree-seva-samiti-community.mp4"
              type="video/mp4"
            />
            Your browser does not support HTML video.
          </video>
          <div className="py-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#546D49]">
              From the field
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#354B3F] sm:text-4xl">
              A closer look.
            </h2>
          </div>
        </div>
      </section>

      <section className="bg-[#DEEAF0] px-5 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl font-medium text-[#354B3F] sm:text-4xl">
              Moments from the community
            </h2>
            <Link
              href="/social-work/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#49643F] transition-colors hover:text-[#354C31]"
            >
              See all photos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {SOCIAL_WORK_MOMENTS.map((item, index) => (
              <figure
                key={item.id}
                className={`relative overflow-hidden bg-[#D6E4E9] ${
                  index === 0
                    ? 'aspect-[4/3] sm:col-span-2 sm:row-span-2 sm:aspect-auto sm:min-h-[420px]'
                    : 'aspect-[4/3]'
                }`}
              >
                <SiteImage
                  src={item.image}
                  alt={item.alt}
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 text-sm text-white">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="focus-areas" className="px-5 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
          <header>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#546D49]">
              Our work
            </p>
            <h2 className="mt-3 max-w-sm font-serif text-3xl font-medium text-[#354B3F] sm:text-4xl">
              Supporting people and communities.
            </h2>
          </header>
          <div>
            <div className="grid gap-3 sm:grid-cols-2">
              {FEATURED_SOCIAL_WORK_AREAS.map((initiative) => (
                <article
                  key={initiative.id}
                  className="border-t border-[#71836E]/25 py-4"
                >
                  <h3 className="font-serif text-lg font-medium text-[#354B3F] sm:text-xl">
                    {initiative.title}
                  </h3>
                </article>
              ))}
            </div>
            <details className="mt-4 border-t border-[#71836E]/35 py-4">
              <summary className="w-fit cursor-pointer text-sm font-semibold text-[#49643F] marker:text-[#49643F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#49643F]">
                More work areas
              </summary>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {MORE_SOCIAL_WORK_AREAS.map((initiative) => (
                  <li
                    key={initiative.id}
                    className="border-l-2 border-[#829A71] pl-3 text-sm text-[#536153]"
                  >
                    {initiative.title}
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </section>

      <section className="bg-[#F1DFCE] px-5 py-10 sm:px-10 sm:py-14">
        <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#546D49]">
              11 years of service
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#354B3F] sm:text-4xl">
              Connect with the Samiti
            </h2>
          </div>
          <address className="grid gap-3 not-italic sm:grid-cols-3">
            <a
              href="mailto:ngoshubhshreesrwasamiti@gmail.com"
              className="break-words border border-[#71836E]/30 bg-[#F9F1E4] p-4 text-sm font-semibold text-[#354C31] transition-colors hover:bg-[#F4E9D7]"
            >
              Email
              <span className="mt-2 block font-normal">
                ngosubhshreesrwasamiti@gmail.com
              </span>
            </a>
            <a
              href="tel:7000016941"
              className="border border-[#71836E]/30 bg-[#F9F1E4] p-4 text-sm font-semibold text-[#354C31] transition-colors hover:bg-[#F4E9D7]"
            >
              Phone
              <span className="mt-2 block font-normal">7000016941</span>
            </a>
            <p className="border border-[#71836E]/30 bg-[#F9F1E4] p-4 text-sm font-semibold text-[#354C31]">
              Address
              <span className="mt-2 block font-normal">
                Shree Krishna housing society, Chunabhatti Kolar Road
              </span>
            </p>
          </address>
        </div>
      </section>
    </div>
  );
}

function ContentReadyPanel({ title }: { title: string }) {
  return (
    <div className="mt-8 rounded-xl border border-dashed border-outline-variant bg-canvas-secondary p-8">
      <h2 className="font-semibold text-on-surface">{title}</h2>
      <p className="mt-2 text-sm text-text-secondary">
        This section is intentionally empty until verified content is provided.
      </p>
    </div>
  );
}
