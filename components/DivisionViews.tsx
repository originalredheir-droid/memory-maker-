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
      <div className="flex flex-col bg-[#FBF8F3] text-[#342D27]">
        <section className="bg-[#F1EAE0] px-6 py-12 text-[#342D27] sm:px-10 sm:py-16">
          <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A0F11]">
                Shubh Shree Seva Samiti
              </p>
              <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
                Social Work Gallery
              </h1>
              <p className="mt-4 max-w-2xl leading-relaxed text-[#594F45]">
                Stories of education, empowerment, and community initiatives.
              </p>
              <Link
                href="/social-work"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#9A0F11] transition-colors hover:text-[#721013]"
              >
                Back to Social Work <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <Image
              src={SOCIAL_WORK_LOGO}
              alt="Shubh Shree Seva Samiti logo"
              width={160}
              height={160}
              className="hidden h-32 w-32 bg-white object-contain p-2 sm:block"
            />
          </div>
        </section>
        <section className="mx-auto w-full max-w-[1200px] px-6 py-12 sm:py-16">
          {SOCIAL_WORK_GALLERY.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SOCIAL_WORK_GALLERY.map((item) => (
                <figure
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-[#6B5A4A]/15 bg-white shadow-sm"
                >
                  <div className="relative aspect-[4/3]">
                    <SiteImage src={item.image} alt={item.alt} />
                  </div>
                  <figcaption className="p-4 text-sm text-[#594F45]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#6B5A4A]/15 bg-white px-6 py-12 text-center shadow-sm sm:px-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F1EAE0] text-[#9A0F11]">
                <ImageIcon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-serif text-3xl font-medium text-[#342D27]">
                Community stories, coming soon
              </h2>
              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-[#594F45]">
                Project photographs will be added here as they are shared. In
                the meantime, learn about the Samiti’s work and areas of focus.
              </p>
              <Link
                href="/social-work"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#9A0F11] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#721013]"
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
    <div className="flex flex-col bg-[#FBF8F3] text-[#342D27]">
    <section className="bg-[#F1EAE0] px-6 py-14 text-[#342D27] sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A0F11]">
              Memory Makers · Social Work
            </p>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium leading-tight sm:text-6xl">
              Transforming lives, empowering communities, building a better
              tomorrow.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#594F45]">
              Shubh Shree Seva Samiti works to create meaningful, sustainable
              change and a more educated, empowered, and self-reliant society.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="#focus-areas"
                className="rounded-full bg-[#9A0F11] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#721013]"
              >
                Our focus areas
              </Link>
              <Link
                href="/social-work/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-[#6B5A4A]/30 px-5 py-3 text-sm font-semibold text-[#51483F] transition-colors hover:border-[#9A0F11] hover:text-[#9A0F11]"
              >
                Social Work Gallery <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[300px] border border-[#6B5A4A]/10 bg-white p-4 shadow-sm">
            <Image
              src={SOCIAL_WORK_LOGO}
              alt="Shubh Shree Seva Samiti logo"
              width={300}
              height={300}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section id="focus-areas" className="px-6 py-14 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-[1200px]">
          <header className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A0F11]">
              Where we focus
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#342D27] sm:text-4xl">
              Our key areas of work
            </h2>
            <p className="mt-4 leading-relaxed text-[#594F45]">
              Our initiatives support children, women, and communities through
              education, opportunity, and participation.
            </p>
          </header>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOCIAL_WORK_INITIATIVES.map((initiative, index) => (
              <article
                key={initiative.id}
                className={`rounded-2xl border border-[#6B5A4A]/15 p-6 shadow-sm ${
                  index % 3 === 1 ? 'bg-[#F1EAE0]' : 'bg-white'
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9A0F11]">
                  Focus area {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#342D27]">
                  {initiative.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#594F45]">
                  {initiative.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F1EAE0] px-6 py-14 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-5 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-7 shadow-sm sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A0F11]">
              Our vision
            </p>
            <h2 className="mt-3 font-serif text-2xl font-medium text-[#342D27] sm:text-3xl">
              Equal opportunities and a life lived with dignity.
            </h2>
            <p className="mt-4 leading-relaxed text-[#594F45]">
              To create an educated, healthy, empowered, and self-reliant
              society where everyone has the opportunity to grow and succeed.
            </p>
          </article>
          <article className="rounded-2xl border-l-4 border-[#9A0F11] bg-white p-7 text-[#342D27] shadow-sm sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A0F11]">
              Our mission
            </p>
            <h2 className="mt-3 font-serif text-2xl font-medium sm:text-3xl">
              Building stronger communities, together.
            </h2>
            <p className="mt-4 leading-relaxed text-[#594F45]">
              We work for social upliftment by promoting education, empowering
              women, supporting children, developing communities, and
              implementing impactful social welfare initiatives.
            </p>
          </article>
        </div>
      </section>

      <section className="px-6 py-14 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A0F11]">
              Our commitment
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#3A2623] sm:text-4xl">
              Working with communities and partners
            </h2>
            <p className="mt-4 leading-relaxed text-[#594F45]">
              With 11 years of experience, Shubh Shree Seva Samiti works with
              government departments, NGOs, CSR partners, institutions, and
              other stakeholders on meaningful social development initiatives.
              We believe in teamwork, transparency, accountability, and
              community participation.
            </p>
          </div>
          <div className="border-l-2 border-[#9A0F11]/60 pl-6 sm:pl-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A0F11]">
              Our philosophy
            </p>
            <p className="mt-3 font-serif text-2xl leading-snug text-[#342D27] sm:text-3xl">
              We work to transform lives, create opportunities, and build a
              better future for generations to come.
            </p>
            <p className="mt-5 text-sm font-semibold uppercase tracking-[0.12em] text-[#594F45]">
              “Empowering People, Transforming Lives, Building a Better
              Society.”
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F1EAE0] px-6 py-14 text-[#342D27] sm:px-10 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A0F11]">
              Get in touch
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium sm:text-4xl">
              Connect with the Samiti
            </h2>
            <p className="mt-3 text-[#594F45]">
              11 years of trust, service, and social commitment.
            </p>
          </div>
          <address className="grid gap-4 not-italic sm:grid-cols-3">
            <a
              href="mailto:ngoshubhshreesrwasamiti@gmail.com"
              className="break-words rounded-xl border border-[#6B5A4A]/10 bg-white p-4 text-sm font-semibold text-[#721013] transition-colors hover:bg-[#FBF8F3]"
            >
              Email
              <span className="mt-2 block font-normal">ngoshubhshreesrwasamiti@gmail.com</span>
            </a>
            <a
              href="tel:7000016941"
              className="rounded-xl border border-[#6B5A4A]/10 bg-white p-4 text-sm font-semibold text-[#721013] transition-colors hover:bg-[#FBF8F3]"
            >
              Phone
              <span className="mt-2 block font-normal">7000016941</span>
            </a>
            <p className="rounded-xl border border-[#6B5A4A]/10 bg-white p-4 text-sm font-semibold text-[#721013]">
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
