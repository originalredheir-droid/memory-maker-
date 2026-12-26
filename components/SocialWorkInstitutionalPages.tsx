import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteImage from '@/components/SiteImage';
import {
  SOCIAL_WORK_CONTACT,
  SOCIAL_WORK_PROGRAM_DETAILS,
  SOCIAL_WORK_UPCOMING_INITIATIVES,
  SOCIAL_WORK_WHATSAPP_HREF,
} from '@/lib/social-work-content';
import SocialWorkGallery from '@/components/SocialWorkGallery';

const SECTION_CLASS = 'px-5 py-12 sm:px-8 sm:py-16';
const CONTAINER_CLASS = 'mx-auto max-w-[1160px]';
const KICKER_CLASS = 'text-xs font-semibold uppercase tracking-[0.2em] text-[#344E30]';
const H2_CLASS = 'mt-3 font-serif text-3xl font-medium leading-tight text-[#22342A] sm:text-4xl';

function PageIntro({
  eyebrow,
  title,
  description,
  tone = 'peach',
  backgroundImage,
  backgroundImagePosition = 'object-center',
}: {
  eyebrow: string;
  title: string;
  description: string;
  tone?: 'peach' | 'blue';
  backgroundImage?: string;
  backgroundImagePosition?: 'object-center' | 'object-[center_35%]';
}) {
  return (
    <section
      className={`relative isolate overflow-hidden px-5 py-12 sm:px-8 sm:py-16 ${
        backgroundImage
          ? 'flex min-h-[400px] items-center bg-[#22342A] sm:min-h-[440px]'
          : tone === 'peach'
            ? 'bg-[#DDAF8D]'
            : 'bg-[#B2C9D0]'
      }`}
    >
      {backgroundImage && (
        <div className="absolute inset-0" aria-hidden="true">
          <SiteImage
            src={backgroundImage}
            alt=""
            sizes="100vw"
            priority
            className={`object-cover ${backgroundImagePosition}`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#16271D]/80 via-[#16271D]/55 to-[#16271D]/35" />
        </div>
      )}
      <div className="relative mx-auto max-w-[1160px]">
        <p className={backgroundImage ? 'text-xs font-semibold uppercase tracking-[0.2em] text-[#F1D9B7]' : KICKER_CLASS}>
          {eyebrow}
        </p>
        <h1 className={`mt-3 max-w-4xl font-serif text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl ${
          backgroundImage ? 'text-white' : 'text-[#22342A]'
        }`}>
          {title}
        </h1>
        <p className={`mt-4 max-w-3xl text-base leading-relaxed sm:text-lg ${
          backgroundImage ? 'text-white/90' : 'text-[#435447]'
        }`}>
          {description}
        </p>
      </div>
    </section>
  );
}

export function SocialWorkAboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About the organization"
        title="Shubh Shree Seva Samiti"
        description="A social welfare organization working towards education, empowerment, community development, and a more self-reliant society."
        backgroundImage="/images/social-work/gallery/story-02.webp"
        backgroundImagePosition="object-[center_35%]"
      />

      <section className={SECTION_CLASS}>
        <div className={`${CONTAINER_CLASS} grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16`}>
          <div>
            <p className={KICKER_CLASS}>Introduction</p>
            <h2 className={H2_CLASS}>Working with people and communities.</h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-[#435447] sm:text-lg">
            <p>
              Shubh Shree Seva Samiti is a social welfare organization committed
              to meaningful and sustainable social change. Its supplied profile
              describes work towards the upliftment of underprivileged,
              disadvantaged, and marginalized communities.
            </p>
            <p>
              The organization states that it has 11 years of experience in
              social service. Its work is described across child education,
              women&apos;s empowerment, social welfare, skill development, and
              community-based initiatives.
            </p>
            <p>
              The Samiti&apos;s profile emphasizes equal opportunities, access
              to education, dignity, teamwork, transparency, accountability,
              and community participation.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[#53694F]/20 bg-[#F1E9D5] px-5 py-12 sm:px-8 sm:py-16">
        <div className={`${CONTAINER_CLASS} grid gap-8 md:grid-cols-2 md:gap-10`}>
          <article className="bg-[#F8F3E8] p-5 sm:p-7">
            <figure className="mb-7">
              <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden rounded-full border-4 border-[#354B2F]/20 bg-[#E6DEC9]">
                <SiteImage
                  src="/images/team/rashmi-pandey-founder.jpeg"
                  alt="Smt. Rashmi Pandey, founder of Shubh Shree Sewa Samiti"
                  sizes="(max-width: 768px) 70vw, 240px"
                  className="object-cover"
                />
              </div>
            </figure>
            <p className={KICKER_CLASS}>Founder, Shubh Shree Sewa Samiti (Bhopal)</p>
            <h2 className={H2_CLASS}>Smt. Rashmi Pandey</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-[#435447]">
              <p>
                Smt. Rashmi Pandey is an active public representative and
                dedicated social worker in Bhopal. For the past 11 years, she
                has worked for social upliftment through politics and public
                service. Her compassion for underprivileged communities and
                strong spirit of service inspired her to establish Shubh Shree
                Sewa Samiti. Through the organization, she is creating
                meaningful grassroots change across Bhopal.
              </p>
              <div>
                <h3 className="font-semibold text-[#22342A]">
                  Child Development &amp; Nutrition
                </h3>
                <p>
                  She has taken the initiative to adopt most of Bhopal&apos;s
                  Anganwadi centres, supporting children&apos;s nutrition,
                  education, and overall care.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#22342A]">
                  Women&apos;s Health &amp; Hygiene
                </h3>
                <p>
                  At the district level, she leads menstrual-hygiene awareness
                  campaigns for women and adolescent girls, along with sanitary
                  pad distribution.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#22342A]">
                  Slum Development &amp; Community Support
                </h3>
                <p>
                  She regularly visits slum communities, providing essential
                  support and helping families access basic facilities.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#22342A]">
                  Support for Girls&apos; Marriages &amp; Humanitarian Services
                </h3>
                <p>
                  Her contributions include supporting marriages for daughters
                  from financially disadvantaged families and facilitating
                  public-welfare services such as Shanti Vahan (hearse van)
                  services for the community.
                </p>
              </div>
              <p>
                Her vision is to build a strong, healthy, aware, and safe
                society through dedicated public service, community
                participation, and social awareness.
              </p>
            </div>
          </article>

          <article className="bg-[#F8F3E8] p-5 sm:p-7">
            <figure className="mb-7">
              <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden rounded-full border-4 border-[#DDAF8D]/50 bg-[#E6DEC9]">
                <SiteImage
                  src="/images/team/alpana-sharma-founder.webp"
                  alt="Alpana Sharma, Program Director – Initiatives at Shubh Shree Sewa Samiti"
                  sizes="(max-width: 768px) 70vw, 240px"
                  className="object-cover"
                />
              </div>
            </figure>
            <p className={KICKER_CLASS}>Program Director – Initiatives</p>
            <h2 className={H2_CLASS}>Alpana Sharma</h2>
            <p className="mt-2 text-sm font-medium text-[#435447]">
              Shubh Shree Sewa Samiti
            </p>
            <div className="mt-4 space-y-4 leading-relaxed text-[#435447]">
              <p>
                Alpana Sharma is the Program Director – Initiatives at Shubh
                Shree Sewa Samiti and the founder of Memory Makers. Based in
                Bhopal, she began her career in print media and worked with
                leading organizations. That experience shaped her
                understanding of communication, marketing, and the everyday
                realities of communities, and inspired her to establish
                Memory Makers.
              </p>
              <p>
                Through Memory Makers, Alpana creates customized souvenirs for
                companies and institutions across India and delivers corporate
                events for leading brands. She brings this experience in
                communication, coordination, and creative problem-solving to
                community initiatives with the Samiti.
              </p>
              <p>
                Her social-work interests include women&apos;s empowerment,
                menstrual-health awareness, and making quality education
                accessible to underprivileged children. She supports practical,
                community-led efforts that create lasting improvements, and
                values collaboration, sincere conversations, and working
                alongside people to turn ideas into meaningful action.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="border-y border-[#53694F]/20 bg-[#B8CDAE] px-5 py-12 sm:px-8 sm:py-16">
        <div className={`${CONTAINER_CLASS} grid gap-8 md:grid-cols-2 md:gap-14`}>
          <article>
            <p className={KICKER_CLASS}>Vision</p>
            <h2 className={H2_CLASS}>An inclusive, self-reliant society.</h2>
            <p className="mt-4 leading-relaxed text-[#435447]">
              To create an educated, healthy, empowered, and self-reliant
              society where every individual has equal opportunities to grow,
              succeed, and live with dignity.
            </p>
          </article>
          <article>
            <p className={KICKER_CLASS}>Mission</p>
            <h2 className={H2_CLASS}>Supporting social upliftment.</h2>
            <p className="mt-4 leading-relaxed text-[#435447]">
              To work continuously for social upliftment by promoting
              education, empowering women, supporting children, developing
              communities, and implementing social welfare initiatives.
            </p>
          </article>
        </div>
      </section>

      <section className={SECTION_CLASS}>
        <div className={CONTAINER_CLASS}>
          <p className={KICKER_CLASS}>Objectives</p>
          <h2 className={H2_CLASS}>A commitment rooted in participation.</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Promote education and holistic development for children.',
              'Encourage women’s empowerment and self-reliance.',
              'Support social welfare and community development.',
              'Encourage vocational learning and livelihood promotion.',
              'Contribute to awareness and social activities.',
              'Work with communities and stakeholders on social development initiatives.',
            ].map((objective) => (
              <p
                key={objective}
                className="border-t border-[#53694F]/35 py-4 leading-relaxed text-[#435447]"
              >
                {objective}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="samiti-upcoming-initiatives"
        className="border-y border-[#53694F]/20 bg-[#F1E9D5] px-5 py-12 sm:px-8 sm:py-16"
      >
        <div className={CONTAINER_CLASS}>
          <p className={KICKER_CLASS}>Upcoming initiatives</p>
          <h2
            id="samiti-upcoming-initiatives"
            className={H2_CLASS}
          >
            Awareness and action for stronger communities.
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-[#435447]">
            Shubh Shree Seva Samiti is preparing these community-focused
            initiatives. They are upcoming projects; timing and further
            activity details will be shared when confirmed.
          </p>
          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {SOCIAL_WORK_UPCOMING_INITIATIVES.map((initiative) => (
              <article
                key={initiative.id}
                className="border border-[#53694F]/25 bg-[#F8F3E8] p-5 sm:p-7"
              >
                <span className="inline-flex bg-[#354B2F] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Upcoming
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-[#22342A]">
                  {initiative.title}
                </h3>
                <p className="mt-3 leading-relaxed text-[#435447]">
                  {initiative.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[#53694F]/20 pt-4 text-sm text-[#435447]">
                  {initiative.focusAreas.map((focusArea) => (
                    <li key={focusArea} className="flex gap-2">
                      <span aria-hidden="true" className="font-semibold text-[#354B2F]">
                        •
                      </span>
                      {focusArea}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#B2C9D0] px-5 py-12 sm:px-8 sm:py-16">
        <div className={`${CONTAINER_CLASS} grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16`}>
          <div>
            <p className={KICKER_CLASS}>Core values</p>
            <h2 className={H2_CLASS}>How the work is guided.</h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              'Teamwork',
              'Transparency',
              'Accountability',
              'Community participation',
              'Dignity and equal opportunity',
              'Inclusion and self-reliance',
            ].map((value) => (
              <li key={value} className="border-b border-[#53694F]/25 py-3 text-[#22342A]">
                {value}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#DDAF8D] px-5 py-10 sm:px-8 sm:py-12">
        <div className={`${CONTAINER_CLASS} flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between`}>
          <div>
            <p className={KICKER_CLASS}>Our motto</p>
            <p className="mt-2 max-w-3xl font-serif text-2xl leading-snug text-[#22342A] sm:text-3xl">
              “{SOCIAL_WORK_CONTACT.motto}”
            </p>
          </div>
          <Link
            href="/social-work/programs"
            className="inline-flex w-fit shrink-0 items-center gap-2 bg-[#354B2F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22342A]"
          >
            Explore our programs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

export function SocialWorkProgramsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our work"
        title="Programs shaped around community needs."
        description="The areas below reflect the organization's supplied profile. Activity details and verified outcome figures can be added as approved information becomes available."
        tone="blue"
        backgroundImage="/images/social-work/gallery/story-05.webp"
      />
      <section className={SECTION_CLASS}>
        <div className={CONTAINER_CLASS}>
          <div className="mb-8 flex flex-wrap gap-2">
            {SOCIAL_WORK_PROGRAM_DETAILS.map((program) => (
              <a
                key={program.id}
                href={`#${program.id}`}
                className="border border-[#53694F]/35 bg-[#F1E9D5] px-3 py-2 text-sm font-medium text-[#22342A] hover:bg-[#B8CDAE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
              >
                {program.title}
              </a>
            ))}
          </div>
          <div className="space-y-10">
            {SOCIAL_WORK_PROGRAM_DETAILS.map((program, index) => (
              <article
                key={program.id}
                id={program.id}
                className="scroll-mt-28 border-t border-[#53694F]/30 pt-7"
              >
                <div className={`grid gap-6 lg:grid-cols-2 lg:items-start lg:gap-10 ${index % 2 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
                  <div>
                    <h2 className="font-serif text-2xl font-medium text-[#22342A] sm:text-3xl">
                      {program.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-[#435447]">
                      {program.introduction}
                    </p>
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[#22342A]">Objectives</h3>
                        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#435447]">
                          {program.objectives.map((objective) => (
                            <li key={objective}>{objective}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#22342A]">Activities described</h3>
                        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#435447]">
                          {program.activities.map((activity) => (
                            <li key={activity}>{activity}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <Link
                      href="/social-work/gallery"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#354B2F] hover:text-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
                    >
                      View related community photos <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                  <figure className="relative aspect-[4/3] overflow-hidden bg-[#B8CDAE]">
                    <SiteImage
                      src={program.image.image}
                      alt={program.image.alt}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 text-sm text-white">
                      {program.image.caption}
                    </figcaption>
                  </figure>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function SocialWorkDonatePartnerPage() {
  return (
    <>
      <section className="bg-[#DDAF8D] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-[1160px] items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
          <div>
            <p className={KICKER_CLASS}>Support the Samiti&apos;s work</p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-tight text-[#22342A] sm:text-5xl lg:text-6xl">
              Your Contribution Can Change Lives.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#435447] sm:text-lg">
              Contributions may support social welfare activities described in
              the Samiti&apos;s profile. Official donation details are being
              verified and will be published here when confirmed.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#donation-methods"
                className="bg-[#354B2F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22342A]"
              >
                Donate Now
              </a>
              <a
                href="#contact"
                className="border border-[#354B2F] px-5 py-3 text-sm font-semibold text-[#22342A] hover:bg-[#B8CDAE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22342A]"
              >
                Contact the Samiti
              </a>
            </div>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden bg-[#B8CDAE]">
            <SiteImage
              src="/images/social-work/gallery/story-05.webp"
              alt="Children receive books during an education outreach activity."
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </figure>
        </div>
      </section>

      <section className={SECTION_CLASS}>
        <div className={CONTAINER_CLASS}>
          <div className="max-w-3xl">
            <p className={KICKER_CLASS}>Why support us?</p>
            <h2 className={H2_CLASS}>Help strengthen people-centred work.</h2>
            <p className="mt-4 leading-relaxed text-[#435447]">
              The organization profile outlines work across education,
              empowerment, skills, and community welfare. Learn about each area
              before deciding how you may wish to support.
            </p>
          </div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {SOCIAL_WORK_PROGRAM_DETAILS.filter((program) =>
              [
                'child-education',
                'women-empowerment',
                'community-development',
                'skill-development',
              ].includes(program.id)
            ).map((program) => (
              <article key={program.id} className="border-t border-[#53694F]/35 py-4">
                <h3 className="font-serif text-lg font-medium text-[#22342A]">
                  {program.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#435447]">
                  {program.introduction}
                </p>
              </article>
            ))}
            <article className="border-t border-[#53694F]/35 py-4">
              <h3 className="font-serif text-lg font-medium text-[#22342A]">
                Social welfare
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#435447]">
                Community outreach, social awareness, and health and hygiene
                awareness activities.
              </p>
            </article>
          </div>
          <Link
            href="/social-work/programs"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#354B2F] hover:text-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
          >
            Read about our programs <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="donation-methods" className="scroll-mt-24 bg-[#B2C9D0] px-5 py-12 sm:px-8 sm:py-16">
        <div className={CONTAINER_CLASS}>
          <p className={KICKER_CLASS}>CSR</p>
          <h2 className={H2_CLASS}>Corporate Social Responsibility</h2>
          <div className="mt-7">
            <div className="border-l-4 border-[#354B2F] bg-[#F1E9D5] p-6">
              <p className="text-lg font-semibold text-[#22342A]">
                CSR Number: <strong className="font-semibold">CSR00116458</strong>
              </p>
              <p className="mt-4 max-w-3xl leading-relaxed text-[#435447]">
                We welcome corporate partnerships that create meaningful and
                measurable social impact. Organizations may support community
                programs, social awareness initiatives, and welfare activities
                through CSR collaboration.
              </p>
              <p className="mt-3 max-w-3xl leading-relaxed text-[#435447]">
                Every partnership is designed around transparent communication,
                shared social objectives, and meaningful community engagement.
                Please contact the Samiti to discuss suitable CSR opportunities
                and contribution requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-y border-[#53694F]/20 bg-[#B2C9D0] px-5 py-12 sm:px-8 sm:py-16">
        <div className={CONTAINER_CLASS}>
          <div>
            <p className={KICKER_CLASS}>Contact &amp; connect</p>
            <h2 className={H2_CLASS}>Speak with the organization.</h2>
            <address className="mt-6 grid gap-3 not-italic">
              <a
                href={`mailto:${SOCIAL_WORK_CONTACT.email}`}
                className="break-words border border-[#53694F]/30 bg-[#F2E9D7] p-4 text-sm font-semibold text-[#22342A] hover:bg-[#F1E9D5]"
              >
                Official email
                <span className="mt-1 block font-normal">{SOCIAL_WORK_CONTACT.email}</span>
              </a>
              <a
                href={`tel:+91${SOCIAL_WORK_CONTACT.phone}`}
                className="border border-[#53694F]/30 bg-[#F2E9D7] p-4 text-sm font-semibold text-[#22342A] hover:bg-[#F1E9D5]"
              >
                Phone
                <span className="mt-1 block font-normal">{SOCIAL_WORK_CONTACT.phone}</span>
              </a>
              <p className="border border-[#53694F]/30 bg-[#F2E9D7] p-4 text-sm font-semibold text-[#22342A]">
                Address
                <span className="mt-1 block font-normal">{SOCIAL_WORK_CONTACT.address}</span>
              </p>
              <a
                href={SOCIAL_WORK_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#53694F]/30 bg-[#F2E9D7] p-4 text-sm font-semibold text-[#22342A] transition-colors hover:bg-[#F1E9D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
              >
                Enquire on WhatsApp
                <span className="mt-1 block font-normal">
                  Chat with Shubh Shree Seva Samiti on {SOCIAL_WORK_CONTACT.phone}
                </span>
              </a>
            </address>
          </div>
        </div>
      </section>

      <section className="bg-[#DDAF8D] px-5 py-12 text-center sm:px-8 sm:py-16">
        <div className="mx-auto max-w-3xl">
          <p className={KICKER_CLASS}>A shared commitment</p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#22342A] sm:text-4xl">
            Together, We Can Build a Better Tomorrow.
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="#donation-methods"
              className="bg-[#354B2F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22342A]"
            >
              Support Our Work
            </a>
            <a
              href="#contact"
              className="border border-[#354B2F] px-5 py-3 text-sm font-semibold text-[#22342A] hover:bg-[#F1E9D5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22342A]"
            >
              Connect With Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export { SocialWorkGallery };
