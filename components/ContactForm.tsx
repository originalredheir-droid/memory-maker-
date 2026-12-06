'use client';

import { useState } from 'react';

export default function ContactForm({
  division = 'Memory Makers',
  reference,
  className = 'mt-8 space-y-5 rounded-2xl border border-brand-pink/30 bg-canvas-secondary p-6 shadow-sm sm:p-8',
}: {
  division?: string;
  reference?: string;
  className?: string;
}) {
  const [attempted, setAttempted] = useState(false);

  return (
    <form
      className={className}
      onSubmit={(event) => {
        event.preventDefault();
        setAttempted(true);
      }}
    >
      <p className="text-sm text-text-secondary">
        Enquiry for: <span className="font-semibold text-on-surface">{division}</span>
      </p>
      {reference && (
        <p className="text-sm text-text-secondary">
          Reference: <span className="font-semibold text-on-surface">{reference}</span>
        </p>
      )}
      <div>
        <label htmlFor="contact-name" className="mb-1 block text-sm font-semibold text-on-surface">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          required
          className="w-full rounded-xl border border-border-subtle bg-canvas-primary px-4 py-3 text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1 block text-sm font-semibold text-on-surface">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full rounded-xl border border-border-subtle bg-canvas-primary px-4 py-3 text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1 block text-sm font-semibold text-on-surface">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          className="w-full rounded-xl border border-border-subtle bg-canvas-primary px-4 py-3 text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </div>
      <button
        type="submit"
        className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Submit enquiry (not connected)
      </button>
      {attempted && (
        <p role="status" className="text-sm font-medium text-on-surface">
          Your message has not been sent. Enquiry delivery is not configured yet.
        </p>
      )}
      <p className="text-xs text-text-secondary">
        Do not enter sensitive personal information; this form does not transmit or store submissions.
      </p>
    </form>
  );
}
