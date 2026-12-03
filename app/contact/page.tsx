import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Memory Makers',
  description: 'Contact Memory Makers about Souvenirs, Events, or Social Work.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string; eventType?: string; ref?: string }>;
}) {
  const params = await searchParams;
  const division =
    params.division === 'events'
      ? 'Events'
      : params.division === 'social-work'
        ? 'Social Work'
        : params.division === 'souvenirs'
          ? 'Souvenirs'
          : 'Memory Makers';

  return (
    <div className="bg-canvas-primary">
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1200px] items-center gap-2 px-6 py-4 text-xs font-medium text-text-secondary"
      >
        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        <span aria-hidden="true">/</span>
        <span className="text-on-surface">Contact</span>
      </nav>
      <div className="mx-auto max-w-[1200px] px-6 pb-16 sm:pb-20">
        <header className="py-8 text-center sm:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold">
            Get in touch
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-on-surface sm:text-6xl">
            Contact Memory Makers
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-secondary">
            Public contact details and company information will be added when
            you provide them. This form is not connected; messages are not sent
            or stored.
          </p>
          {params.eventType && (
            <p className="mx-auto mt-4 inline-flex border border-brand-gold/40 bg-canvas-secondary px-4 py-2 text-sm text-on-surface">
              Event category selected: <span className="ml-1 font-semibold">{params.eventType}</span>
            </p>
          )}
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="border border-border-subtle bg-canvas-secondary p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">
              Send us a message
            </p>
            <h2 className="mt-2 font-serif text-2xl text-on-surface sm:text-3xl">
              Start a conversation
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Enquiry for {division}. Form delivery details will be confirmed
              before this page is made operational.
            </p>
            <ContactForm
              division={division}
              reference={params.ref}
              className="mt-6 space-y-5"
            />
          </section>

          <aside className="bg-primary p-6 text-on-primary sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary-fixed-dim">
              Visit &amp; connect
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl">
              Contact details
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-inverse-on-surface/90">
              The public contact information you provide will be placed here.
            </p>
            <dl className="mt-7 divide-y divide-inverse-on-surface/20 border-y border-inverse-on-surface/20">
              {['Email', 'Phone', 'Address'].map((label) => (
                <div key={label} className="py-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary-fixed-dim">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm text-inverse-on-surface/90">
                    Details to be provided
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 border border-dashed border-inverse-on-surface/30 p-5 text-sm text-inverse-on-surface/80">
              Location or map placeholder
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
