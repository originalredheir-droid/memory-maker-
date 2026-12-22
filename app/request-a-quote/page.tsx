import ContactForm from '@/components/ContactForm';
import { createPageMetadata } from '@/lib/page-metadata';

export const metadata = createPageMetadata(
  'Request a Corporate Gift Quote | Memory Makers',
  'Request a quote for corporate gifts, souvenirs, or custom merchandise from Memory Makers in Bhopal.',
  '/request-a-quote'
);

export default async function RequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; ref?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <header className="rounded-3xl bg-pastel-warm-cream px-7 py-9 sm:px-10 sm:py-12">
        <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-9 bg-brand-pink" />
          Souvenirs
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium text-on-surface sm:text-6xl">
          Request a Quote
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-on-surface-variant">
          This enquiry form is not connected to a submission service. Your
          information will not be sent or stored.
        </p>
      </header>
      <ContactForm
        division="Souvenirs / product enquiry"
        reference={params.product ?? params.ref}
      />
    </div>
  );
}
