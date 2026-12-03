import Link from 'next/link';
import { ArrowRight, CalendarDays, Image as ImageIcon } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import SiteImage from '@/components/SiteImage';
import {
  EVENT_HERO_IMAGE,
  EVENT_GALLERY,
  SOCIAL_WORK_GALLERY,
  SOCIAL_WORK_INITIATIVES,
} from '@/lib/division-data';
import { SOUVENIR_CATEGORIES } from '@/lib/catalog-routes';

const EVENT_CATEGORIES = [
  'Corporate Events',
  'Conferences',
  'Exhibitions',
  'College Events',
  'Cultural Programmes',
  'Weddings',
  'Social Events',
  'Other',
];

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

      <section className="relative isolate overflow-hidden bg-primary text-on-primary">
        <div
          aria-hidden="true"
          className="absolute -right-20 -top-32 h-[28rem] w-[28rem] rounded-full border border-secondary-fixed-dim/20"
        />
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-20 h-[24rem] w-[24rem] rounded-full border border-secondary-fixed-dim/20"
        />
        <div className="relative mx-auto max-w-[1200px] px-6 py-20 text-center sm:px-10 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-secondary-fixed-dim">
            About Memory Makers
          </p>
          <h1 className="mx-auto mt-5 max-w-4xl font-serif text-5xl font-medium leading-tight sm:text-6xl lg:text-7xl">
            Our story, in your words
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-inverse-on-surface/90">
            Company background and approved brand details will be added here
            when you share them.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Our story
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-on-surface sm:text-5xl">
              The story behind Memory Makers
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-secondary">
              This space is reserved for the company introduction and history
              you will provide. No dates, claims, or achievements are assumed.
            </p>
          </div>
          <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-outline-variant bg-canvas-secondary p-8 text-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                Image placeholder
              </p>
              <p className="mt-3 font-serif text-2xl text-on-surface">
                Approved brand or story photograph
              </p>
              <p className="mt-2 text-sm text-text-secondary">
                To be supplied with the About details
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas-secondary px-6 py-14 sm:px-10 sm:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              At a glance
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-on-surface sm:text-4xl">
              Details to be provided
            </h2>
          </div>
          <div className="mt-8 grid gap-px border border-border-subtle bg-border-subtle sm:grid-cols-3">
            {['Company details', 'Milestones', 'Team information'].map((label) => (
              <div key={label} className="bg-canvas-primary px-6 py-8 text-center">
                <p className="font-serif text-2xl text-primary">To be added</p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.15em] text-text-secondary">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1200px]">
          <header className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Our journey
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-on-surface sm:text-4xl">
              Milestones to be shared
            </h2>
          </header>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {['First milestone', 'A moment in the journey', 'What comes next'].map((label) => (
              <article
                key={label}
                className="border-t border-brand-gold/60 bg-canvas-secondary p-6 sm:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-gold">
                  To be provided
                </p>
                <h3 className="mt-3 font-serif text-2xl text-on-surface">{label}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  Timeline details will be added from the information you provide.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-canvas-secondary px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1200px]">
          <header className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              What we stand for
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-on-surface sm:text-4xl">
              Our values
            </h2>
          </header>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {['Value one', 'Value two', 'Value three', 'Value four'].map((label) => (
              <article
                key={label}
                className="border border-border-subtle bg-canvas-primary p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center border border-brand-gold/40">
                  <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-brand-gold" />
                </div>
                <h3 className="mt-4 font-serif text-xl text-on-surface">{label}</h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Approved value details to be added.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-8 md:grid-cols-[0.9fr_1.1fr]">
          <div className="flex aspect-[4/3] items-center justify-center border border-dashed border-outline-variant bg-pastel-warm-cream p-8 text-center">
            <p className="font-serif text-2xl text-text-secondary">
              Team photograph placeholder
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              The people behind Memory Makers
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-on-surface sm:text-4xl">
              Team profiles to be provided
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-text-secondary">
              Names, roles, and biographies will appear here after you share
              approved details.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border-subtle px-6 py-14 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            Explore Memory Makers
          </p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              { label: 'Souvenirs', href: '/souvenirs', summary: 'Browse the existing product catalogue.', surface: 'bg-pastel-warm-cream' },
              { label: 'Events', href: '/events', summary: 'Explore the Events division.', surface: 'bg-pastel-powder-blue' },
              { label: 'Social Work', href: '/social-work', summary: 'Visit the dedicated Social Work experience.', surface: 'bg-pastel-peach' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`group border border-border-subtle p-7 transition-colors hover:border-brand-gold/60 ${item.surface}`}
              >
                <h2 className="font-serif text-2xl font-medium text-on-surface">{item.label}</h2>
                <p className="mt-2 text-text-secondary">{item.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Explore <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function EventsView() {
  return (
    <div className="flex flex-col">
      <section className="bg-canvas-secondary px-6 py-8 sm:px-10 sm:py-12">
        <div className="relative isolate mx-auto flex min-h-[480px] max-w-[1360px] items-center overflow-hidden bg-inverse-surface px-7 py-12 sm:px-12 lg:px-16">
          <div className="absolute inset-0">
            <SiteImage
              src={EVENT_HERO_IMAGE.image}
              alt={EVENT_HERO_IMAGE.alt}
              priority
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="object-cover object-center"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-inverse-surface/90 via-inverse-surface/65 to-inverse-surface/10"
          />
          <div className="relative max-w-3xl text-inverse-on-surface">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-secondary-fixed-dim">
              <span className="h-px w-9 bg-brand-gold" />
              Memory Makers · Events
            </p>
            <h1 className="mt-4 font-serif text-5xl font-medium leading-tight sm:text-7xl">
              Events
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-inverse-on-surface/90">
              Explore moments from the Memory Makers event archive. Service
              details and project information will be added when confirmed.
            </p>
            <Link
              href="/contact?division=events"
              className="mt-7 inline-flex items-center gap-2 bg-secondary-fixed-dim px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-secondary-fixed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-fixed-dim"
            >
              Events enquiry <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-6 py-14 sm:py-16">
        <div className="flex items-center gap-3">
          <CalendarDays className="h-7 w-7 text-primary" aria-hidden="true" />
          <div>
            <h2 className="font-serif text-3xl font-medium text-on-surface">
              Event categories
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Categories are listed for discovery; specific services and experience are pending confirmation.
            </p>
          </div>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {EVENT_CATEGORIES.map((category) => (
            <li
              key={category}
              className="rounded-xl border border-border-subtle bg-canvas-primary font-medium text-on-surface transition-colors hover:border-brand-gold/60 hover:bg-pastel-warm-cream"
            >
              <Link
                href={`/contact?division=events&eventType=${encodeURIComponent(category)}`}
                className="block rounded-xl p-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-canvas-primary px-6 py-12">
        <div className="mx-auto max-w-[1200px] rounded-2xl border-l-4 border-brand-gold bg-canvas-soft p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-medium text-on-surface">
            Event planning and organisation
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-text-secondary">
            Service scope, planning process, and responsibilities will be
            documented after they are confirmed by the client.
          </p>
        </div>
      </section>

      <section className="bg-canvas-secondary px-6 py-14 sm:py-16">
        <div className="mx-auto max-w-[1200px]" aria-labelledby="event-gallery-title">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
            From the archive
          </p>
          <h2 id="event-gallery-title" className="mt-2 font-serif text-3xl font-medium text-on-surface sm:text-4xl">
            Moments from our events
          </h2>
          <p className="mt-3 max-w-2xl text-text-secondary">
            A selection of photographs from event setups, programmes, and gatherings.
          </p>
          {EVENT_GALLERY.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {EVENT_GALLERY.map((item) => (
                <figure key={item.id} className="group overflow-hidden border border-border-subtle bg-canvas-primary">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <SiteImage
                      src={item.image}
                      alt={item.alt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-gold">
                      {item.eventType}
                    </p>
                    <p className="mt-2 font-serif text-xl text-on-surface">{item.title}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-5 flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-outline-variant bg-canvas-primary p-8 text-center">
              <ImageIcon className="h-8 w-8 text-text-secondary" aria-hidden="true" />
              <p className="mt-3 font-semibold text-on-surface">Event photographs coming soon</p>
              <p className="mt-1 max-w-lg text-sm text-text-secondary">
                No verified event portfolio images are available in this repository.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1200px] px-6 py-14 sm:py-16">
        <h2 className="font-serif text-3xl font-medium text-on-surface">
          Souvenirs catalogue categories
        </h2>
        <ul className="mt-5 flex flex-wrap gap-3">
          {SOUVENIR_CATEGORIES.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/souvenirs/${category.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-canvas-soft px-4 py-2 text-sm font-medium text-on-surface hover:bg-pastel-warm-cream"
              >
                {category.label} <ArrowRight className="h-4 w-4" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export type SocialWorkPageName = 'home' | 'about' | 'initiatives' | 'gallery' | 'contact';

export function SocialWorkView({ page }: { page: SocialWorkPageName }) {
  if (page === 'contact') {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <PageIntro eyebrow="Social Work" title="Contact" description="This contact form is not yet connected to a submission service. Messages entered here will not be sent." />
        <ContactForm division="Social Work" />
      </div>
    );
  }

  if (page === 'about') {
    return (
      <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
        <PageIntro
          eyebrow="Social Work"
          title="About"
          description="Organisation identity, background, governance, and relationship details will be added once they have been confirmed. No legal or organisational relationship is assumed here."
        />
        <ContentReadyPanel title="Organisation information pending confirmation" />
      </div>
    );
  }

  if (page === 'initiatives') {
    return (
      <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16">
        <PageIntro
          eyebrow="Social Work"
          title="Initiatives"
          description="This page is ready for verified initiative information. No programme names, statuses, beneficiaries, or impact figures are published without confirmation."
        />
        {SOCIAL_WORK_INITIATIVES.length > 0 ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOCIAL_WORK_INITIATIVES.map((initiative) => (
              <article
                key={initiative.id}
                className="rounded-xl border border-border-subtle bg-canvas-secondary p-6"
              >
                <h2 className="font-serif text-xl font-semibold text-on-surface">
                  {initiative.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {initiative.summary}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <ContentReadyPanel title="Initiative information will be added when approved" />
        )}
      </div>
    );
  }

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
          <Link
            href="/social-work/about"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-on-primary hover:bg-primary-container"
          >
            About Social Work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-[1200px] gap-5 px-6 py-14 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'About', href: '/social-work/about', text: 'Organisation context will be added when verified.' },
          { title: 'Initiatives', href: '/social-work/initiatives', text: 'Initiative details are being prepared for review.' },
          { title: 'Gallery', href: '/social-work/gallery', text: 'Approved photographs will be added when available.' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl border border-border-subtle bg-canvas-primary p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="font-serif text-2xl font-semibold text-on-surface">{item.title}</h2>
            <p className="mt-2 text-text-secondary">{item.text}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Visit page <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
        <Link
          href="/social-work/contact"
          className="rounded-2xl border border-border-subtle bg-pastel-sage p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <h2 className="font-serif text-2xl font-semibold text-on-surface">Contact</h2>
          <p className="mt-2 text-text-secondary">The enquiry form is not yet connected.</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Contact Social Work <ArrowRight className="h-4 w-4" />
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
