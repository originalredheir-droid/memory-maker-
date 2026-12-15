'use client';

import { useState } from 'react';

const FIELD_CLASS =
  'w-full border border-[#53694F]/45 bg-[#F7F1E3] px-3 py-2.5 text-[#22342A] placeholder:text-[#667368] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#354B2F]';
const LABEL_CLASS = 'mb-1.5 block text-sm font-semibold text-[#22342A]';

function SubmissionNotice() {
  return (
    <p
      role="status"
      aria-live="polite"
      className="border-l-2 border-[#354B2F] bg-[#B8CDAE] p-3 text-sm leading-relaxed text-[#22342A]"
    >
      This form is not connected and your message has not been sent or stored.
      Please contact the Samiti directly by email or phone.
    </p>
  );
}

export function CsrEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="grid gap-5 border border-[#53694F]/35 bg-[#F2E9D7] p-5 sm:grid-cols-2 sm:p-7"
    >
      <div>
        <label className={LABEL_CLASS} htmlFor="csr-organization">
          Organization name
        </label>
        <input
          className={FIELD_CLASS}
          id="csr-organization"
          name="organization"
          autoComplete="organization"
          required
        />
      </div>
      <div>
        <label className={LABEL_CLASS} htmlFor="csr-contact">
          Contact person
        </label>
        <input
          className={FIELD_CLASS}
          id="csr-contact"
          name="contactPerson"
          autoComplete="name"
          required
        />
      </div>
      <div>
        <label className={LABEL_CLASS} htmlFor="csr-designation">
          Designation
        </label>
        <input
          className={FIELD_CLASS}
          id="csr-designation"
          name="designation"
          autoComplete="organization-title"
          required
        />
      </div>
      <div>
        <label className={LABEL_CLASS} htmlFor="csr-email">
          Official email
        </label>
        <input
          className={FIELD_CLASS}
          id="csr-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>
      <div>
        <label className={LABEL_CLASS} htmlFor="csr-phone">
          Phone
        </label>
        <input
          className={FIELD_CLASS}
          id="csr-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
        />
      </div>
      <div>
        <label className={LABEL_CLASS} htmlFor="csr-interest">
          Area of interest
        </label>
        <select
          className={FIELD_CLASS}
          id="csr-interest"
          name="areaOfInterest"
          defaultValue=""
          required
        >
          <option value="" disabled>
            Select an area
          </option>
          <option>Child education</option>
          <option>Women empowerment</option>
          <option>Skill development</option>
          <option>Community welfare</option>
          <option>Social development projects</option>
          <option>Other / to discuss</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className={LABEL_CLASS} htmlFor="csr-message">
          Message
        </label>
        <textarea
          className={FIELD_CLASS}
          id="csr-message"
          name="message"
          rows={5}
          required
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="bg-[#354B2F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22342A]"
        >
          Submit enquiry (not connected)
        </button>
        {submitted && (
          <div className="mt-4">
            <SubmissionNotice />
          </div>
        )}
        <p className="mt-3 text-xs leading-relaxed text-[#435447]">
          Please do not include sensitive personal or financial information.
        </p>
      </div>
    </form>
  );
}

export function GeneralEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="grid gap-4"
    >
      <div>
        <label className={LABEL_CLASS} htmlFor="general-name">
          Name
        </label>
        <input
          className={FIELD_CLASS}
          id="general-name"
          name="name"
          autoComplete="name"
          required
        />
      </div>
      <div>
        <label className={LABEL_CLASS} htmlFor="general-email">
          Email
        </label>
        <input
          className={FIELD_CLASS}
          id="general-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </div>
      <div>
        <label className={LABEL_CLASS} htmlFor="general-phone">
          Phone (optional)
        </label>
        <input
          className={FIELD_CLASS}
          id="general-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
        />
      </div>
      <div>
        <label className={LABEL_CLASS} htmlFor="general-message">
          Message
        </label>
        <textarea
          className={FIELD_CLASS}
          id="general-message"
          name="message"
          rows={4}
          required
        />
      </div>
      <button
        type="submit"
        className="w-fit bg-[#354B2F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#263A2C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22342A]"
      >
        Submit enquiry (not connected)
      </button>
      {submitted && <SubmissionNotice />}
      <p className="text-xs leading-relaxed text-[#435447]">
        This form does not transmit or store information. Please do not include
        sensitive personal details.
      </p>
    </form>
  );
}
