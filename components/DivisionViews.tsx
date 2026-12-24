import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteImage from '@/components/SiteImage';
import SocialWorkGallery from '@/components/SocialWorkGallery';
import SocialWorkHeroCarousel from '@/components/SocialWorkHeroCarousel';
import TrustedBrands from '@/components/TrustedBrands';
import {
  EVENT_HERO_IMAGE,
  EVENT_GALLERY,
  SOCIAL_WORK_GALLERY,
} from '@/lib/division-data';
import { SOCIAL_WORK_PROGRAM_DETAILS } from '@/lib/social-work-content';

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

      <section
        aria-labelledby="memory-makers-founder"
        className="border-y border-border-subtle bg-canvas-secondary px-6 py-16 sm:px-10 sm:py-24"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
            <figure>
              <div className="relative mx-auto aspect-square w-full max-w-[420px] overflow-hidden rounded-full bg-canvas-soft">
                <SiteImage
                  src="/images/team/alpana-sharma-founder.webp"
                  alt="Alpana Sharma, founder of Memory Makers, reviewing documents"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm font-medium text-text-secondary">
                Alpana Sharma, Founder of Memory Makers
              </figcaption>
            </figure>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
                Meet the founder
              </p>
              <h2
                id="memory-makers-founder"
                className="mt-3 font-serif text-4xl font-medium leading-tight text-on-surface sm:text-5xl"
              >
                Alpana Sharma
              </h2>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-text-secondary">
                Founder, Memory Makers
              </p>
              <div className="mt-6 space-y-4 leading-relaxed text-text-secondary">
                <p>
                  “I believe that real change does not come from mere
                  showmanship, but from honest, grassroots efforts.” From
                  Bhopal, Madhya Pradesh, Alpana began her career with a
                  reputed newspaper and went on to work across several leading
                  print-media organizations. The experience shaped her
                  understanding of marketing, professional ethics, and the
                  ground realities of society—and gave her the confidence to
                  establish Memory Makers.
                </p>
                <p>
                  Today, she designs and delivers bespoke, customized
                  souvenirs across Pan India, tailored to the brand identity
                  and specific requirements of corporate companies and major
                  institutions. She also executes corporate events for leading
                  brands, earning the trust of top beverage manufacturers,
                  FMCG brands, the Tourism Department, and the Education
                  Department.
                </p>
              </div>

              <div className="mt-8 border-t border-border-subtle pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
                  A step towards meaningful change
                </p>
                <p className="mt-3 leading-relaxed text-text-secondary">
                  Alongside her professional work, Alpana is a social-work
                  activist with Shubh Shree Seva Samiti, founded by Smt.
                  Rashmi Pandey. Her grassroots focus includes menstrual
                  hygiene awareness and rural women’s empowerment, making
                  quality education accessible to underprivileged children,
                  and creating practical, lasting improvements rather than
                  work done only for appearances.
                </p>
                <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                  <li className="border-t-2 border-brand-pink pt-3 text-sm leading-relaxed text-text-secondary">
                    <strong className="block text-on-surface">
                      Women’s health &amp; empowerment
                    </strong>
                    Supporting rural and underprivileged women to become
                    health-conscious, safe, and financially self-reliant.
                  </li>
                  <li className="border-t-2 border-brand-pink pt-3 text-sm leading-relaxed text-text-secondary">
                    <strong className="block text-on-surface">
                      Child education &amp; upliftment
                    </strong>
                    Helping children move away from begging and access quality
                    education and a brighter future.
                  </li>
                  <li className="border-t-2 border-brand-pink pt-3 text-sm leading-relaxed text-text-secondary">
                    <strong className="block text-on-surface">
                      Meaningful social work
                    </strong>
                    Focusing on concrete steps that bring lasting improvement
                    to people’s lives.
                  </li>
                </ul>
                <p className="mt-5 text-sm leading-relaxed text-text-secondary">
                  She values meaningful conversations, sincere collaboration,
                  and working with people who turn ideas into real action.
                </p>
              </div>
            </div>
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

      <section
        aria-labelledby="events-introduction"
        className="bg-canvas-secondary px-5 py-9 sm:px-10 sm:py-11"
      >
        <div className="mx-auto max-w-[1200px]">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Event moments
          </p>
          <h2
            id="events-introduction"
            className="mt-2 font-serif text-2xl font-medium text-on-surface sm:text-3xl"
          >
            Gatherings, celebrations, and shared experiences.
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-text-secondary">
            Browse photographs from cultural programmes, conferences,
            celebrations, and live performances.
          </p>
        </div>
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
    return <SocialWorkGallery />;
  }

  return (
    <div className="flex flex-col bg-[#F2E9D7] text-[#22342A]">
      <SocialWorkHeroCarousel />

      <section className="bg-[#263C2E] px-5 py-12 text-[#F6EBD4] sm:px-10 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D8A478]">
              About Shubh Shree Seva Samiti
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight sm:text-4xl">
              Empowering people. Transforming lives. Building a better society.
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[#EEE3CA]">
            <p>
              Shubh Shree Seva Samiti is a social welfare organization
              committed to meaningful and sustainable change. Its supplied
              profile describes work for underprivileged, disadvantaged, and
              marginalized communities, with a belief that everyone deserves
              opportunity, education, dignity, and a better quality of life.
            </p>
            <p>
              The organization states that it has 11 years of experience in
              social service. Its work spans child education and development,
              women&apos;s empowerment, social welfare, skill development, and
              community-based initiatives.
            </p>
            <p>
              Teamwork, transparency, accountability, and community
              participation are identified in the profile as important to its
              approach. Explore the programs, read the organization&apos;s
              background, or view community photo stories.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm font-semibold text-[#D8A478]">
              <Link href="/social-work/about" className="underline underline-offset-4 hover:text-white">
                About the organization
              </Link>
              <Link href="/social-work/programs" className="underline underline-offset-4 hover:text-white">
                Our programs
              </Link>
              <Link href="/social-work/gallery" className="underline underline-offset-4 hover:text-white">
                Community gallery
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="field-film" className="bg-[#B8CDAE] px-5 py-12 sm:px-10 sm:py-16">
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
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#344E30]">
              From the field
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#22342A] sm:text-4xl">
              A closer look.
            </h2>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#344E30]">
              Our purpose
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium text-[#22342A] sm:text-4xl">
              Empowering people, transforming lives.
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <article>
              <h3 className="font-serif text-xl font-medium text-[#22342A]">Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#435447]">
                Promote education, empower women, support children, develop
                communities, and work on social welfare initiatives.
              </p>
            </article>
            <article>
              <h3 className="font-serif text-xl font-medium text-[#22342A]">Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#435447]">
                An educated, healthy, empowered, and self-reliant society where
                everyone has equal opportunity and dignity.
              </p>
            </article>
            <Link
              href="/social-work/about"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#354B2F] hover:text-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
            >
              About the organization <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#B2C9D0] px-5 py-12 sm:px-10 sm:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-3xl font-medium text-[#22342A] sm:text-4xl">
              Moments from the community
            </h2>
            <Link
              href="/social-work/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#354B2F] transition-colors hover:text-[#263A2C]"
            >
              See all photos <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {SOCIAL_WORK_MOMENTS.map((item, index) => (
              <figure
                key={item.id}
                className={`relative overflow-hidden bg-[#AFC7CE] ${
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
        <div className="mx-auto max-w-[1200px]">
          <header className="mb-7 grid gap-4 md:grid-cols-[0.7fr_1.3fr] md:items-end md:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#344E30]">
                Our work
              </p>
              <h2 className="mt-3 max-w-sm font-serif text-3xl font-medium text-[#22342A] sm:text-4xl">
                Supporting people and communities.
              </h2>
            </div>
            <p className="max-w-3xl leading-relaxed text-[#435447]">
              The areas below are taken from the organization&apos;s supplied
              profile. Learn about each focus area and explore related community
              photographs; verified outcome figures have not been provided.
            </p>
          </header>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SOCIAL_WORK_PROGRAM_DETAILS.map((program) => (
              <article
                key={program.id}
                className="overflow-hidden border border-[#53694F]/30 bg-[#F1E9D5]"
              >
                <figure className="relative aspect-[4/3] bg-[#B8CDAE]">
                  <SiteImage
                    src={program.image.image}
                    alt={program.image.alt}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </figure>
                <div className="p-5">
                  <h3 className="font-serif text-xl font-medium text-[#22342A]">
                    {program.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#435447]">
                    {program.introduction}
                  </p>
                  <Link
                    href={`/social-work/programs#${program.id}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#354B2F] hover:text-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
                  >
                    Program details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#B8CDAE] px-5 py-10 sm:px-10 sm:py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#344E30]">
              Support community work
            </p>
            <h2 className="mt-2 max-w-2xl font-serif text-3xl font-medium text-[#22342A] sm:text-4xl">
              Your contribution can help sustain social welfare activities.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#435447]">
              Donation methods and documents will be published only after
              official details have been verified.
            </p>
          </div>
          <Link
            href="/social-work/donate-and-partner"
            className="inline-flex w-fit shrink-0 items-center gap-2 bg-[#354B2F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22342A]"
          >
            Donate &amp; Partner <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-[#DDAF8D] px-5 py-10 sm:px-10 sm:py-14">
        <div className="mx-auto grid max-w-[1200px] gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#344E30]">
              11 years of social service, as stated
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#22342A] sm:text-4xl">
              Connect with the Samiti
            </h2>
          </div>
          <address className="grid gap-3 not-italic sm:grid-cols-3">
            <a
              href="mailto:ngoshubhshreesrwasamiti@gmail.com"
              className="break-words border border-[#53694F]/30 bg-[#EFE2C8] p-4 text-sm font-semibold text-[#263A2C] transition-colors hover:bg-[#D7B996]"
            >
              Email
              <span className="mt-2 block font-normal">
                ngosubhshreesrwasamiti@gmail.com
              </span>
            </a>
            <a
              href="tel:+917000016941"
              className="border border-[#53694F]/30 bg-[#EFE2C8] p-4 text-sm font-semibold text-[#263A2C] transition-colors hover:bg-[#D7B996]"
            >
              Phone
              <span className="mt-2 block font-normal">7000016941</span>
            </a>
            <p className="border border-[#53694F]/30 bg-[#EFE2C8] p-4 text-sm font-semibold text-[#263A2C]">
              Address
              <span className="mt-2 block font-normal">
                Shree Krishna Housing Society, Chunabhatti, Kolar Road, Bhopal.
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
