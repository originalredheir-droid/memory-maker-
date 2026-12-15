import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';
import SiteImage from '@/components/SiteImage';
import {
  DONATION_DOCUMENTS,
  REPORT_DOCUMENT_GROUPS,
  SOCIAL_WORK_CONTACT,
  SOCIAL_WORK_PROGRAM_DETAILS,
} from '@/lib/social-work-content';
import { CsrEnquiryForm, GeneralEnquiryForm } from '@/components/SocialWorkEnquiryForms';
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
}: {
  eyebrow: string;
  title: string;
  description: string;
  tone?: 'peach' | 'blue';
}) {
  return (
    <section
      className={`px-5 py-12 sm:px-8 sm:py-16 ${
        tone === 'peach' ? 'bg-[#DDAF8D]' : 'bg-[#B2C9D0]'
      }`}
    >
      <div className="mx-auto max-w-[1160px]">
        <p className={KICKER_CLASS}>{eyebrow}</p>
        <h1 className="mt-3 max-w-4xl font-serif text-4xl font-medium leading-tight text-[#22342A] sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#435447] sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}

function PendingValue({ children = 'To be supplied by the organization' }: { children?: string }) {
  return <span className="font-normal text-[#435447]">{children}</span>;
}

function PendingDocument({ title }: { title: string }) {
  return (
    <article className="flex h-full flex-col border border-[#53694F]/30 bg-[#F1E9D5] p-5">
      <div className="flex items-start gap-3">
        <FileText aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#354B2F]" />
        <h3 className="font-serif text-xl font-medium text-[#22342A]">{title}</h3>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[#435447]">
        Document pending from organization.
      </p>
      <dl className="mt-4 space-y-2 border-t border-[#53694F]/20 pt-3 text-xs leading-relaxed text-[#495A49]">
        <div>
          <dt className="inline font-semibold text-[#435447]">Document year: </dt>
          <dd className="inline">To be supplied</dd>
        </div>
        <div>
          <dt className="inline font-semibold text-[#435447]">Issue / validity: </dt>
          <dd className="inline">To be supplied where applicable</dd>
        </div>
        <p>No view or download is available until an approved document is supplied.</p>
      </dl>
    </article>
  );
}

export function SocialWorkAboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About the organization"
        title="Shubh Shree Seva Samiti"
        description="A social welfare organization working towards education, empowerment, community development, and a more self-reliant society."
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

      <section className={SECTION_CLASS}>
        <div className={`${CONTAINER_CLASS} grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
          <header>
            <p className={KICKER_CLASS}>Leadership &amp; governance</p>
            <h2 className={H2_CLASS}>People responsible for the organization.</h2>
          </header>
          <div className="border border-dashed border-[#53694F]/45 bg-[#F1E9D5] p-5 sm:p-7">
            <p className="font-semibold text-[#22342A]">Leadership and governing body</p>
            <p className="mt-2 leading-relaxed text-[#435447]">
              Names, roles, and approved biographies are pending confirmation
              from the organization.
            </p>
            <p className="mt-5 border-t border-[#53694F]/25 pt-4 text-sm text-[#435447]">
              Organization registration details:{' '}
              <PendingValue>official name, registration number, issuing authority, and validity details pending</PendingValue>
            </p>
          </div>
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
                    <div className="mt-5 border-l-2 border-[#5A704A] bg-[#F2E9D7] p-3 text-sm leading-relaxed text-[#435447]">
                      <span className="font-semibold text-[#22342A]">Impact reporting: </span>
                      Verified outcome figures for this program have not been supplied.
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

export function SocialWorkReportsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Reports & transparency"
        title="Documents and reporting."
        description="Official reports and certificates will be published here after they are supplied and approved for public sharing. No document or registration status is implied by this page."
      />
      <section className={SECTION_CLASS}>
        <div className={CONTAINER_CLASS}>
          <div className="mb-7 border-l-4 border-[#354B2F] bg-[#B8CDAE] p-4 leading-relaxed text-[#22342A]">
            Documents have not yet been provided for publication. Items marked
            pending are not links and cannot currently be viewed or downloaded.
          </div>
          <div className="space-y-8">
            {REPORT_DOCUMENT_GROUPS.map((group) => (
              <section key={group.title} aria-labelledby={`reports-${group.title.replaceAll(' ', '-')}`}>
                <h2
                  id={`reports-${group.title.replaceAll(' ', '-')}`}
                  className="font-serif text-2xl font-medium text-[#22342A]"
                >
                  {group.title}
                </h2>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#435447]">
                  {group.description}
                </p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.entries.map((entry) => (
                    <PendingDocument key={entry} title={entry} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function DonationMethodCard({
  title,
  description,
  details,
}: {
  title: string;
  description: string;
  details: [string, string][];
}) {
  return (
    <article className="flex h-full flex-col border border-[#53694F]/30 bg-[#F1E9D5] p-5">
      <h3 className="font-serif text-xl font-medium text-[#22342A]">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#435447]">{description}</p>
      <dl className="mt-5 space-y-3 border-t border-[#53694F]/20 pt-4 text-sm">
        {details.map(([label, value]) => (
          <div key={label} className="grid gap-1">
            <dt className="font-semibold text-[#22342A]">{label}</dt>
            <dd className="break-words text-[#435447]">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

function DonationDocumentCard({ title }: { title: string }) {
  return (
    <article className="border border-[#53694F]/30 bg-[#F1E9D5] p-4">
      <h3 className="font-semibold text-[#22342A]">{title}</h3>
      <dl className="mt-3 space-y-2 text-sm text-[#435447]">
        <div>
          <dt className="inline font-medium text-[#22342A]">Registration number: </dt>
          <dd className="inline">Not supplied / pending verification</dd>
        </div>
        <div>
          <dt className="inline font-medium text-[#22342A]">Status: </dt>
          <dd className="inline">Not verified</dd>
        </div>
        <div>
          <dt className="inline font-medium text-[#22342A]">Validity: </dt>
          <dd className="inline">To be confirmed, where applicable</dd>
        </div>
      </dl>
      <p className="mt-3 border-t border-[#53694F]/20 pt-3 text-xs leading-relaxed text-[#495A49]">
        Document pending from organization. No certificate is represented as held.
      </p>
    </article>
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
                href="#csr-partnership"
                className="border border-[#354B2F] px-5 py-3 text-sm font-semibold text-[#22342A] hover:bg-[#B8CDAE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22342A]"
              >
                Become a CSR Partner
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
          <p className={KICKER_CLASS}>Donation methods</p>
          <h2 className={H2_CLASS}>Official details will be added after verification.</h2>
          <p className="mt-4 max-w-3xl border-l-4 border-[#354B2F] bg-[#F2E9D7] p-4 leading-relaxed text-[#22342A]">
            Please do not transfer money using unverified information. Account,
            UPI, and QR details are not yet available on this website.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <DonationMethodCard
              title="Bank transfer"
              description="Banking details have not been supplied or verified."
              details={[
                ['Account holder', 'Pending verification'],
                ['Bank name', 'Pending verification'],
                ['Account number', 'Not provided'],
                ['IFSC', 'Not provided'],
                ['Branch', 'Not provided'],
              ]}
            />
            <DonationMethodCard
              title="UPI donation"
              description="No UPI payment details are active on this page."
              details={[
                ['UPI ID', 'Not provided; pending verification'],
                ['Payment status', 'Not available'],
              ]}
            />
            <DonationMethodCard
              title="QR code donation"
              description="A QR code will only be displayed after it is supplied and verified."
              details={[
                ['QR code', 'Pending from organization'],
                ['Payment status', 'No QR code is active'],
              ]}
            />
          </div>
        </div>
      </section>

      <section className={SECTION_CLASS}>
        <div className={CONTAINER_CLASS}>
          <p className={KICKER_CLASS}>Registration &amp; tax documentation</p>
          <h2 className={H2_CLASS}>Verification before representation.</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-[#435447]">
            The following cards are document placeholders only. This website
            does not confirm that the Samiti holds any listed registration or
            certificate. Tax treatment and eligibility for domestic or foreign
            donations have not been verified.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DONATION_DOCUMENTS.map((document) => (
              <DonationDocumentCard key={document} title={document} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#B8CDAE] px-5 py-12 sm:px-8 sm:py-16">
        <div className={CONTAINER_CLASS}>
          <p className={KICKER_CLASS}>Financial transparency</p>
          <h2 className={H2_CLASS}>Reports will be shared when approved.</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Annual financial reports',
              'Audited statements',
              'Donation utilization reports',
              'Project expenditure reports',
              'Annual organizational reports',
            ].map((title) => (
              <PendingDocument key={title} title={title} />
            ))}
          </div>
          <Link
            href="/social-work/reports"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#354B2F] hover:text-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]"
          >
            Visit Reports &amp; Transparency <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="csr-partnership" className="scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16">
        <div className={`${CONTAINER_CLASS} grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12`}>
          <div>
            <p className={KICKER_CLASS}>CSR &amp; institutional partnerships</p>
            <h2 className={H2_CLASS}>Explore areas for collaboration.</h2>
            <p className="mt-4 leading-relaxed text-[#435447]">
              Organizations and institutions may enquire about possible
              collaboration around education initiatives, women&apos;s
              empowerment, skill development, community welfare, and social
              development projects.
            </p>
            <p className="mt-4 border-l-2 border-[#5A704A] bg-[#F2E9D7] p-3 text-sm leading-relaxed text-[#435447]">
              An enquiry does not confirm CSR-1 status, project eligibility, or
              implementation eligibility. These details require verification.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-serif text-2xl font-medium text-[#22342A]">
              CSR partnership enquiry
            </h3>
            <CsrEnquiryForm />
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-y border-[#53694F]/20 bg-[#B2C9D0] px-5 py-12 sm:px-8 sm:py-16">
        <div className={`${CONTAINER_CLASS} grid gap-8 lg:grid-cols-2 lg:gap-12`}>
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
              <p className="border border-dashed border-[#53694F]/45 bg-[#F2E9D7] p-4 text-sm text-[#435447]">
                WhatsApp contact, Google Maps link, and official social media
                profiles: pending confirmation. No external link is active.
              </p>
            </address>
          </div>
          <div className="border border-[#53694F]/30 bg-[#F2E9D7] p-5 sm:p-7">
            <h3 className="font-serif text-2xl font-medium text-[#22342A]">
              General enquiry
            </h3>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-[#435447]">
              For now, use the official contact details above to reach the
              organization. This form is a layout preview only.
            </p>
            <GeneralEnquiryForm />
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
