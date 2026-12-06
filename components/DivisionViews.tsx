import Link from 'next/link';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';
import SiteImage from '@/components/SiteImage';
import TrustedBrands from '@/components/TrustedBrands';
import {
  EVENT_HERO_IMAGE,
  EVENT_GALLERY,
  SOCIAL_WORK_GALLERY,
} from '@/lib/division-data';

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
          <div aria-hidden="true" className="mx-auto mt-10 h-px w-20 bg-brand-gold" />
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <header>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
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
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-brand-gold"
            >
              Explore the Souvenirs catalogue <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex flex-col justify-center border-l-2 border-brand-gold py-2 pl-6 sm:pl-10">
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
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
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
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-brand-gold"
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
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16">
        <PageIntro
          eyebrow="Social Work"
          title="Gallery"
          description="Approved Social Work photographs and accompanying information will appear here."
        />
        {SOCIAL_WORK_GALLERY.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOCIAL_WORK_GALLERY.map((item) => (
              <figure key={item.id} className="overflow-hidden rounded-xl bg-canvas-secondary">
                <div className="relative aspect-[4/3]">
                  <SiteImage src={item.image} alt={item.alt} />
                </div>
                <figcaption className="p-4 text-sm text-text-secondary">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-outline-variant bg-canvas-secondary p-8 text-center">
            <ImageIcon className="h-8 w-8 text-text-secondary" aria-hidden="true" />
            <p className="mt-3 font-semibold text-on-surface">No approved gallery images are available yet</p>
            <p className="mt-1 text-sm text-text-secondary">
              No product or merchandise images are used as Social Work evidence.
            </p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <section className="bg-canvas-secondary px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] rounded-3xl bg-pastel-peach p-7 sm:p-12 lg:p-16">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-9 bg-brand-gold" />
            Memory Makers · Social Work
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl font-medium leading-tight text-on-surface sm:text-7xl">
            Social Work
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-on-surface-variant">
            A dedicated place for verified information about Memory Makers’
            Social Work division. More details will be added when confirmed.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-6 py-14">
        <Link
          href="/social-work/gallery"
          className="block max-w-sm rounded-2xl border border-border-subtle bg-canvas-primary p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <h2 className="font-serif text-2xl font-semibold text-on-surface">Gallery</h2>
          <p className="mt-2 text-text-secondary">Approved photographs will be added when available.</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Visit page <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </section>
    </div>
  );
}

function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-on-surface sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-secondary">{description}</p>
    </header>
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
