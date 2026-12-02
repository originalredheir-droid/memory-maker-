import Link from 'next/link';
import { ArrowRight, CalendarDays, Image as ImageIcon } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import SiteImage from '@/components/SiteImage';
import {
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
    <div className="mx-auto max-w-[1360px] px-6 py-12 sm:px-10 sm:py-16 lg:px-12">
      <nav aria-label="Breadcrumb" className="text-sm text-text-secondary">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-on-surface">About</span>
      </nav>
      <header className="mt-8 max-w-5xl rounded-3xl bg-pastel-warm-cream px-7 py-10 sm:px-12 sm:py-14">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-9 bg-brand-gold" />
          About Memory Makers
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium leading-tight text-on-surface sm:text-6xl">
          Three divisions, one connected experience
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-on-surface-variant">
          Memory Makers brings together Souvenirs, Events, and Social Work.
          Further company and organisation information will be added when
          verified details are available.
        </p>
      </header>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          { label: 'Souvenirs', href: '/souvenirs', summary: 'Browse the existing product catalogue.', surface: 'bg-pastel-warm-cream' },
          { label: 'Events', href: '/events', summary: 'Explore the Events division.', surface: 'bg-pastel-powder-blue' },
          { label: 'Social Work', href: '/social-work', summary: 'Visit the dedicated Social Work experience.', surface: 'bg-pastel-peach' },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`group rounded-2xl border border-border-subtle p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${item.surface}`}
          >
            <h2 className="font-serif text-3xl font-medium text-on-surface">{item.label}</h2>
            <p className="mt-2 text-text-secondary">{item.summary}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Explore <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function EventsView() {
  return (
    <div className="flex flex-col">
      <section className="bg-pastel-powder-blue/40 px-6 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 rounded-3xl bg-pastel-powder-blue p-7 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:px-16 lg:py-16">
          <div>
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-9 bg-brand-gold" />
            Memory Makers · Events
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl font-medium leading-tight text-on-surface sm:text-7xl">
            Events
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-on-surface-variant">
            Memory Makers’ Events division is focused on event management and
            organisation. Service details and project information will be
            published when confirmed.
          </p>
          <Link
            href="/contact?division=events"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-on-primary hover:bg-primary-container"
          >
            Events enquiry <ArrowRight className="h-4 w-4" />
          </Link>
          </div>
          <div className="border-l-2 border-brand-gold/60 pl-6 lg:ml-8">
            <p className="font-serif text-2xl leading-snug text-primary sm:text-3xl">
              Corporate gatherings, conferences, cultural moments, and more.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
              Explore event categories while verified service information and
              portfolio materials are being prepared.
            </p>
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
        <div className="mx-auto max-w-[1200px]">
          <h2 className="font-serif text-3xl font-medium text-on-surface">
            Event gallery
          </h2>
          {EVENT_GALLERY.length > 0 ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {EVENT_GALLERY.map((item) => (
                <figure key={item.id} className="overflow-hidden rounded-xl bg-canvas-primary">
                  <div className="relative aspect-[4/3]">
                    <SiteImage src={item.image} alt={item.alt} />
                  </div>
                  <figcaption className="p-4">
                    <p className="font-semibold text-on-surface">{item.title}</p>
                    <p className="mt-1 text-sm text-text-secondary">{item.eventType}</p>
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
