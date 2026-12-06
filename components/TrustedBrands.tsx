import Image from 'next/image';

const CLIENT_LOGOS = [
  { name: 'REC', image: '/images/clients/REC_logo.svg' },
  { name: 'Chhattisgarh', image: '/images/clients/CHHATISGARLOGO.svg' },
  {
    name: 'Madhya Pradesh Tourism',
    image: '/images/clients/Madhya Pradesh Tourism Logo Vector.svg',
  },
  { name: 'Indian Oil', image: '/images/clients/Indian_Oil_Logo.svg' },
  { name: 'BSNL', image: '/images/clients/BSNL_logo_with_slogan.svg' },
  { name: 'LIC', image: '/images/clients/LIC.svg' },
  { name: 'Dabur', image: '/images/clients/Dabur-Logo.wine.svg' },
  { name: 'Airtel', image: '/images/clients/Bharti_Airtel_Logo.svg' },
  { name: 'Coca-Cola', image: '/images/clients/Coca-Cola_logo.svg' },
  { name: 'Rakesh', image: '/images/clients/rakes.svg' },
  { name: 'Narayana Schools', image: '/images/clients/Narayana_Schools.svg' },
];

export default function TrustedBrands() {
  return (
    <section
      aria-labelledby="trusted-brands-title"
      className="px-5 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-[1200px]">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-brand-gold">
          Trusted by
        </p>
        <h2
          id="trusted-brands-title"
          className="mt-3 text-center font-serif text-3xl font-medium text-on-surface sm:text-4xl"
        >
          Brands and partners
        </h2>
        <div
          role="group"
          aria-label="Client brands"
          className="client-logo-marquee mt-8"
        >
          <div className="client-logo-marquee-track">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="client-logo-marquee-group"
              >
                {CLIENT_LOGOS.map((logo) => (
                  <div key={logo.name} className="client-logo-marquee-item">
                    <Image
                      src={logo.image}
                      alt={copy === 0 ? logo.name : ''}
                      width={160}
                      height={72}
                      sizes="160px"
                      aria-hidden={copy === 1 ? true : undefined}
                      className="h-14 w-36 object-contain"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
