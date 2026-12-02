import type { Metadata } from 'next';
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
    <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <header className="rounded-3xl bg-pastel-powder-blue px-7 py-9 sm:px-10 sm:py-12">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-9 bg-brand-gold" />
          Contact
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium text-on-surface sm:text-6xl">
          Contact Memory Makers
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-surface-variant">
          This form is not connected to an enquiry service yet. No message will be
          sent or stored.
        </p>
        {params.eventType && (
          <p className="mt-3 text-sm text-on-surface-variant">
            Event category selected:{' '}
            <span className="font-semibold">{params.eventType}</span>
          </p>
        )}
      </header>
      <ContactForm division={division} reference={params.ref} />
    </div>
  );
}
