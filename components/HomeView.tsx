'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import SiteImage from './SiteImage';

const HERO_SLIDES = [
  {
    chapter: '01 · Curated Gifting',
    title: 'Thoughtfully Curated Corporate Souvenirs',
    desc: 'Customised merchandise, tactile keepsakes, and bespoke gift sets crafted for teams, milestones, and memorable brand experiences.',
    badge: '2025 Lookbook · Bespoke Editions',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA0dd7t5n1mor9IaL4Z6ytlMN0QarJXGltIbV2K0FUqUyEOOxQEJWwuwN1LjzQhoctriapAyCtQwKlXx493ZGjVybMRJPmr_PL96Zn27_wldOJA1CFm1EdWGiDDuyJLHXiMkFx3ytk5F36pfLexUKnPob8k_ihx6bxkEqRrXBCeO60tjXRwqTYAeugPpryIqwkmcWqNfbE5aY5GQr9yPVX-GWuEBNmyxQhJRCwzS2If-8K3IGhGDKG8',
  },
  {
    chapter: '01 · Events & Summits',
    title: 'Merchandise Designed for Teams & Events',
    desc: 'From conference welcome kits to everyday office essentials, every item is tailored to carry your brand identity with quiet craft.',
    badge: 'Events & Summits · Custom Branding',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAPz2OTwEZdbMY-XOOrOhKcg0kCzjptacabxZhxMA6i96WvqgOBsd46yDyCTgQCWUxPw3WRagk6kEh4PGqvG-QL1tc7bokkRv4wHPUDzTho0HMdxX8s-G93dUyMlVBsuQaTHunlmjXvbYMuJf4j6Gy3ApegZcysDPWbZtdR4cJjXkHRv1MIJNRad_LLzQ3-z6npQ7ZgYq6yfmspUyYsPPjMMoan3WweI3_wQ3v1LIk',
  },
  {
    chapter: '01 · Tactile Craft',
    title: 'Tactile Gifts That Leave a Lasting Impression',
    desc: 'Explore pastel ceramic drinkware, organic canvas totes, and sculpted recognition awards curated for modern organisations.',
    badge: 'Curated Edits · Ready to Customise',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAwlGnGamm5SvsYcz5u0DTgymibVNrnt4z0ValQq1PhnEBQGhzX3dZzPR3Am8FegbmSTAGjmh6jNJXeGjysf6FIlBpB_Jd8Jdinxu3RPaNt-KQNWbGLi1itgG52lLaymxBRYV7C4SSNJ6VbKDeh3vCNyRATBWtpixmh81no3XYlB1IzbP5ECfXuw4eJYkOS72u_KBFmhx03syYrY2J1IN3GpUH7r-kMT6f6FzzEtUk',
  },
];

const OCCASIONS = [
  {
    tag: 'Onboarding',
    title: 'Employee Welcome',
    href: '/products?occasion=Employee+Welcome',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBlvMCRWHQTgXpd7XAxm7UCLUXIWfRKNOzmgawps9bX96edY8kYEAJQ2AcmtQl9INQWB0UOUceKd6OSpfOoPst6NiTJbLa-8-SYOhVgL1M4eUxTj8DsC6ZuWEZ4o1BejxIm1Yvl34MElkyW-NNiPuTMOMuD0EMCai83FbaAjzNMUajXUQcfoXXG9LakCS54lFZugs2KXHwUiYr2PChXtXQXYP20zQB4F6bl2NI96c8',
  },
  {
    tag: 'Summits & Offsites',
    title: 'Corporate Events',
    href: '/products?occasion=Annual+Summit+%26+Gala',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDwhK0y7cL2Ao0_oOUReYCDqoU61JBHjhXuj1rQrAsh4Y5d65lLc_ujuEaYbOfjlhYelmCqOKu3wQJiTDxPIGaRoZaa4zd-sTkpEPPV4qE5oATSOb_HXJpKY_nbAGwhsPrPxlRujA5X1kZCiDzQFcyYknk_6Y4Wgpi-lbxvYzqqWbuP0Q8l7IxKpt5BuRvax5VtNeAQ5njqPqd6Z6e6kXXuJngjiF-N0MzeumeNkpY',
  },
  {
    tag: 'Partnerships',
    title: 'Client Appreciation',
    href: '/products?occasion=Client+Appreciation',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDMtf6QWhhco7hXpSDOeqE1nPLMWduT8iR23ZHShSYI_lDtT3kt6dBZT2uCfH-6xkM8tR9U_dodeaEStWK07SEMKoD3fyNtZSzGRdZIkbI-p3fUd_nf71fcz3RtHGkY4a8U6gmPnFXJtt55Tn9R0by1vhM51Wstg0YFKngq2oh0M7geULdFDxPGhk8Dqk_0lTdYbtFtcDABnH3p-GWdU1RMV0iIqjlPSZf2dP0LEMo',
  },
  {
    tag: 'Seasonal',
    title: 'Festive Gifting',
    href: '/products?occasion=Festive+%26+Year-End',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCEw_ObYxcmM19dyousljEl7C9Z58eGALE627arsicQlbTPrv9TcaTBkSgc-9Dxa_rTpA8-QbcJM864zQlZXa89itXrc7I4HqfJ9HxpWDBDePgDfKw-qnd9zlPj6jQYc4mODAvZbLaWUAv7REAflGO2YHKp1ZVLray7pedmwQX6b8JkarAYrQB8vObDB2_np31d50ubIqr-aLBG89et0oOZw4W-sEVoxVYHh6M7l2Q',
  },
  {
    tag: 'Recognition',
    title: 'Awards & Milestones',
    href: '/awards-and-souvenirs',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD6t1pnFlFfOkAeo2O6ulg_EjAtduH-_Bezv8IrOeBz0Iqh1lCUw-zTO3aI1ExvSVUEXIemCOBIObrcpSZyzbOiorqAQpaJ0Xk0UEPQV-YiSgvEii1FYC8DRbuiCsK8NjbMm6vdXDAAVRF6OEb40ErGb-IYwPcnTxxHOp10o9PdslZlax3JMGsG9F8ctHFjoPssZimYg8ca0z564x18qQQ8Hp2VliIHiyuQMzdxM_U',
  },
];

const FEATURED_PRODUCTS = [
  {
    category: 'Bags & Totes',
    title: 'Canvas Tote Bags',
    desc: 'Heavyweight organic cotton totes with custom screen-print or embroidery.',
    bg: 'bg-pastel-peach',
    detailHref: '/products/heavyweight-organic-canvas-tote',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA5pSdHonCbYcE7T0hoj6-aqUWhBxcsin_b_OHeaToEory4bQRtVc5dOPA9xLXvbOODwlKieYvX1f3LoGqMUWaCBdDv-Y0uMO8Gv7Bvid6i_GgFIKMrSlyJWRd93XHLnsOmuEx9wZxT_s52wFDB-o-luEUzwmiYAqRhzt67h-Wp0AQSAlNgpqPxrr0i-iDz9XjOHh1PATtfg_orwYjwNGjByPlMOXQWATrzp0GsE566CtcCffpoaH0_',
  },
  {
    category: 'Drinkware',
    title: 'Pastel Ceramic Mugs',
    desc: 'Matte stoneware mugs in curated pastel glazes with subtle logo etching.',
    bg: 'bg-pastel-sage',
    detailHref: '/products/matte-pastel-stoneware-mug',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDyUVrTd0Q046yCuEPOmfg2Q35U24rKmQlMUf2k2-gEFiRXoHWZC0TJU97z5bFgve5uPV46RjfEj8em-esekZTpug-vBsdkgEvKfAnSpoH7rvx9VzvBVt2-EjQERTPL8zTgLr2W3JajL9peWbTGsumPgymk5jHOgHp7sA9BsU6S76QpJEcZiuF7kJ4H16vfgKLTv_Sj-wyQrmLom8sZikRZnXjmN21OYxYoWOz3ajpNSHGmCQzcoTcG',
  },
  {
    category: 'Stationery & Office',
    title: 'Executive Notebook & Pen Set',
    desc: 'Textured vegan-leather folio paired with a balanced metal rollerball pen.',
    bg: 'bg-pastel-powder-blue',
    detailHref: '/products/executive-vegan-leather-folio-suite',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDPTeqQIJ-KIdICXfFePSpMT-1cL0WjXbxIRbN-SeDGAbAd_bj1Worbhvvxf-XFjqssM5T3kW7n9pzZB8PrTiagbofJDNbryhbX9zc_VFe2KPIMCdbuT8jenKRwbR73dhZancHmuNc5QFhGMucjmAKO8FbVVxxATt2xLGqIbKazt96NwpgP-oSi3OF0XRpuIOMpEhPxlmcDjZUXh-lB9YWVM6RXFqEPzpj3QF2-Pua71udATPXBqHxo',
  },
  {
    category: 'Awards & Recognition',
    title: 'Wooden Appreciation Plaque',
    desc: 'Sculpted walnut and brushed brass recognition plaque for milestone awards.',
    bg: 'bg-pastel-butter-yellow',
    detailHref: '/products/sculpted-walnut-brass-plaque',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBL2xN6-HcxrW0LKCZH_hsbQr8Wv7xtrTVRR7x65Hpo9hhkIv0Pq_BatiytqsK7HV2mO-v9OOFHh2QhrgKqwP3tFNNrdD63PKynjPq88rX8PdbBd-gyceNcUtSiTKr5xFl1sihVxeZQUVQUCd994L7eni5s6r5-mXipw0W0IVkJiDtIv41Fu8Tc6i1uiG15xRS9BhIRXguU6STJ5gA7dyz5NmTHFSmaSm3_lAC3epx5naH-29P5emw1',
  },
  {
    category: 'Custom Merchandise',
    title: 'Insulated Travel Tumbler',
    desc: 'Double-wall vacuum tumbler with powder-coated finish and laser engraving.',
    bg: 'bg-pastel-lavender',
    detailHref: '/products/thermal-insulated-travel-tumbler',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIPHyy2A2gCuBjy8tMHYCUHLnPvdWQbYu98OGeL9r8F5AKSCVPiGe7-MujDWzOrQmWPDePx_c1TQcIfUQOuKrWT6-9aHjLTyXGBuNsAD_7amY74KFSaQd2HGUp6NdHCFFz-Im5Yf33UdQJO8hOEdBzOJ9Ej5D72iZ_4wsmGtwqJ0HKVSPs-I1EbNeaXpRJeCXdiijk8KZAoOETZHS4X_g4a5O50KE9mUqLKLcZ4Cw',
  },
];

const FEATURED_CATEGORIES = [
  {
    title: 'Bags & Totes',
    href: '/bags-and-accessories',
    bg: 'bg-pastel-peach',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAjSaCXB1epvPG6b6oAwvudMRuIc57SJPPyIGKmvOHn3yaNquyu-KN-d0ocG6GqORFclCn_g0wG_r1_jYCzTOm8CCtchap6N7wMQY2kMwd4YAMIjOMlISaRz76t_UTN8VTjju3rV_EJpSA_9LROBErJq9g72ZhKdqlRIBLvkV68y4En4z0YcgvMZ6boAoIR57wKutvok_-nR3hnLXmG2lJQ2JuFqSE0nBgDHOut0Qw',
  },
  {
    title: 'Drinkware',
    href: '/drinkware',
    bg: 'bg-pastel-sage',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCe6HJsmQ2lE4A-cSpaW5qNpMd6-LUO4ceKpThvYdF-4jShjeMQw9JpnfEVuKoWXp-GTeBp8oUCqIw8bpxCA0MGJY7qGX80IBwRebITWaLtB_YL9pzaL2lXu12WEeD6MJRcT_Hxc6oFLcW0qMASIwKj0bKOJiFzVHqi8jFq8pVZMBlxqflKOKyqMJ-ApvZnU0KxfnEky6oD3tsBKwHQS-nVynk7Un4awSCbPws5h38',
  },
  {
    title: 'Stationery & Office',
    href: '/stationery-and-office',
    bg: 'bg-pastel-powder-blue',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqSCHOVfkhZmkmXcXoBxYOfW05C69VfGIUyxlXYoeiNSEG8eqBesSwl_A0zOAcc_gAm7PsgErg4AMtgFwB0C_iWvi10woHxuOhKxIRgppXfFBilAWZUjdsgkXaEMsFdEETSbLzYBqdNTFy4vTyeBooCYDT48SXQoLP8w9S318DUTRIu0RluwlyYhdykm997403yE23zRm8JaoSxTXPOzUZOGkYxQuqzNx1JyPVLbw',
  },
  {
    title: 'Apparel & Wearables',
    href: '/custom-merchandise',
    bg: 'bg-pastel-lavender',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDV4_fNlbesMby4CtUfqX8tsjeHKPNTLq2Vg5NWY5ZPc_fV3LB-wBl1lxxczjJ3IzydJqdyqGrMk_UjKL4BPWUYDQhVqHXwPbsPAB2YBhMd-HFhdDovrZTM-YbRcN3vW0x3RsDVWE1KzcjRuYr5vM3VftYeNi3Ic2qoDqCxG2XX_fJgxzSKO80hkTqF6G6UWkVMVkQ10MNF_Pv-R_e_gbesAzwZvXXyj1aesBjJC5w',
  },
  {
    title: 'Awards & Recognition',
    href: '/awards-and-souvenirs',
    bg: 'bg-pastel-butter-yellow',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcrbrHecrffuVFmxCpLDFrMHs3c3Ff8krtweQeFKtMxRMDA8NeojY_Td8g0NWbM9nIZnkw0MXwdX0AiuqJg7nsZk6OOdk2lwHZVmEuY5Mgp18KKsO15RdejnJ9VXqTjt1dsH44qDepxx7MAYTeGChoMGnwV2L6j7goC72zU8OK_RsbDaOiCn1f643U4PR3mEwV-k_MxkTNxqg8uWYPMQptmUDJJxbDPE6a0hWpdUI',
  },
  {
    title: 'Souvenirs & Keepsakes',
    href: '/awards-and-souvenirs',
    bg: 'bg-pastel-warm-cream',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBqeEIrch637wYJDKZca9imFEsSKZe0E2ttDAbYWLvIiFF4JoTP5BTOuGqM4UN3ESFmSm1ZbRnOlFuQ2WJVZfLLYBdXuhzW4keZIHV6-cfqBMEBGAWQYm36d4V3NELnzxhy6Vqv_x2XHY69wfrJRKoD5kZLPWD7kex16ADS2Y0kMR90HuV7wVf7kA62ATQPlsJ5Uvxn_55jJAB_S0uL39Ore_lt72Y5m7ovXW5oq9c',
  },
  {
    title: 'Gift Sets & Hampers',
    href: '/corporate-gifting',
    bg: 'bg-pastel-peach',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClNuPAhMz1OmhACrFEKuNx_XQ8Og5nVxjumhyVPJKX8RyFZZ4d_m913iUcdN0M2VduLm8qrz9lkzuipDYOl6urwoFqucHOM8hTgiIwd08E79Kphqum286Op_oYsoW7kebXy7YASv2BU89XT3MgNc6iDs2yU9FrKIXZOTLQehCsQUja8cBmmEsHVexG_ogMXbHh_oqmUmrRG5fE3CUBED2Uj0zp0nL2tD3iMO8lOt0',
  },
  {
    title: 'Custom Merchandise',
    href: '/custom-merchandise',
    bg: 'bg-pastel-powder-blue',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuByv9-0gzUN-Z6Vub7TWI3nFLRb17RMcgfzmg3kyKT6EfS23rw9svrzgvk-BYOR2eogE_XIhfqy4Av1OeJjTG5rfdJCJhqa6XdkVJf1OR1wrR1J5OYYiNGVEW0myHqOv7U0NmCiuKzS2bLSIq6JFICR5tJvI7YAX-AoSq-6Um0USKb11Tz2dKgiF79xw2S77i3xz78XS1op7ENHbCHrY7bn_3jrDmhnSNqU_x_tleo',
  },
];

const SIGNATURE_COLLECTIONS = [
  {
    title: 'Corporate Essentials',
    subtitle: 'Timeless staples for daily office life.',
    bg: 'bg-pastel-powder-blue',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCncPQSz3PxiY_UeeiIhFgeyNODd70jbAuuOu6zbOtL61luEfh-KjKbVgPvF_FexxsHdtZr0ZTwXMUKxyxtMECqewnx4K1n-HPib_Yw9x3P6SAJWucN5BxSkK1k2E77cUWbENyOVire-kyOWynTRZNpe0gBPcRLaBxvH0MPWqsiJ09vUgGP5BAIpp6OyWQb4Jru7jaxurnlWAgrRA7tA67OUZJaCOxQYElUtPiFzzs',
  },
  {
    title: 'Thoughtful Keepsakes',
    subtitle: 'Commemorative pieces built to last.',
    bg: 'bg-pastel-peach',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBeGtPxZQnM4xzYHSaeHkQ0R_oSrjpzBTxqpBG427PCKi-fqvdBixQ0ufTzcblpJoXVCOOtv2gHfWPJx1SZSgQ960BT5fBwYaGckM6d9n6UIHrBfOnAS851ZGO4es0JRLJeodaU3Aftcoh2bBIknEGsFfPu3uESWjDq0Urh_dptdfTwkKWeAVEIUJkkA46oidZZ7xksXk2lmWQzHooTPURcqh9tkVgvsV1LYgjIB9k',
  },
  {
    title: 'Everyday Merchandise',
    subtitle: 'Practical, brand-forward favourites.',
    bg: 'bg-pastel-sage',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9TO2j7DWw4eYYX5V-iPgXYZp9iD7EayojXy8pbd6Vfiyd9NAAD_gzpFVmpHnzhXyzO_bzA6LQxHtYecSfqu0k32AI6GZIuA1rgXqNGzTLo1BK-KMJPd-zuyBDqC3ku0re0-BTt6lgyVXovzkuseIRpQOWLpKyt9txsvkf1BeIf4OUi-hk2REfkBR4XbgOJ0rZUAkQTwRcPRw7YQ9JualmdCGcWo3hDdgDAwRdHLg',
  },
  {
    title: 'Custom Creations',
    subtitle: 'Made-to-order concepts from scratch.',
    bg: 'bg-pastel-butter-yellow',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC4KIlndtQlHfEEfwzahUs5xLUUemjMNnCj273fMvgD0E38rQB0JEqxTBY5jNuo9r2tzX5IfTYewlEAdVHw7GmUkyPIavXX4KuN7N3gFpKVK_CgzoFzqTN4pkCWm9k_0b7HSHcd-0m-nAGquF5nDYm6TCxHNN86COJj8n-ZmsipGQR0vtojUyaOjx9COPBa14JVkC5o7fQcMwOoDjWp3PKagqG9kTiTgb383yDe2l4',
  },
];

export default function HomeView() {
  const [slideIndex, setSlideIndex] = useState(0);
  const current = HERO_SLIDES[slideIndex];

  const prevSlide = () =>
    setSlideIndex((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlideIndex((i) => (i + 1) % HERO_SLIDES.length);

  return (
    <div className="flex flex-col w-full">
      {/* A. Main Campaign Hero */}
      <section className="w-full bg-canvas-secondary py-8 lg:py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="relative rounded-2xl bg-pastel-warm-cream overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[520px]">
              <div className="lg:col-span-5 p-8 sm:p-10 lg:p-14 flex flex-col justify-center gap-6 z-10 order-2 lg:order-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {current.chapter}
                </span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={slideIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <h1 className="font-serif text-[36px] leading-[42px] lg:text-[52px] lg:leading-[60px] font-semibold tracking-tight text-on-surface">
                      {current.title}
                    </h1>
                    <p className="text-base text-on-surface-variant max-w-md leading-relaxed">
                      {current.desc}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 bg-primary-container text-on-primary px-6 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-primary transition-colors shadow-sm whitespace-nowrap"
                  >
                    <span>Explore Products</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/digital-catalogue"
                    className="inline-flex items-center gap-2 bg-canvas-primary text-on-surface px-6 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-canvas-soft transition-colors shadow-sm whitespace-nowrap"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>View Digital Catalogue</span>
                  </Link>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center gap-2">
                    {HERO_SLIDES.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() => setSlideIndex(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === slideIndex
                            ? 'w-8 bg-primary'
                            : 'w-2 bg-outline-variant hover:bg-primary/60'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous slide"
                      onClick={prevSlide}
                      className="w-10 h-10 rounded-full bg-canvas-primary/90 text-on-surface flex items-center justify-center hover:bg-canvas-primary transition-colors shadow-sm cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next slide"
                      onClick={nextSlide}
                      className="w-10 h-10 rounded-full bg-canvas-primary/90 text-on-surface flex items-center justify-center hover:bg-canvas-primary transition-colors shadow-sm cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 h-[320px] sm:h-[420px] lg:h-[560px] relative overflow-hidden order-1 lg:order-2">
                <SiteImage
                  src={current.image}
                  alt={current.title}
                  priority
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
                <div className="absolute bottom-5 right-5 bg-canvas-primary/90 backdrop-blur-md px-4 py-2.5 rounded-xl shadow-md">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {current.badge}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Secondary Campaign Banner */}
      <section className="w-full bg-canvas-primary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl overflow-hidden bg-pastel-peach shadow-sm">
            <div className="lg:col-span-7 h-[300px] sm:h-[360px] lg:h-[440px] relative overflow-hidden">
              <SiteImage
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWaFZ5nw8o6-hAKf4E1UsbE4Ztqu8SfiuwW6YLCIp_X5w6heGQArbrjNgxYCV4EMmzBKe2u6HGrioiXnGNas6Tn2Y5cTRiKV9TMmTCwL95x0UBAGes5QwdPkXagCIe1BXNixKEC2Cs74gXlTP9PZv_KMykJCHmYxcaCZnwiwEUs-oKbOEi1e-HsnFbou3Pp4ssGjOM4ehRaV5EWATHD3Cxefg4oOX3RXnD1NuvrsBMOtCv6rnXdRIW"
                alt="Curated corporate welcome gift box"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-center gap-4 bg-pastel-peach">
              <span className="text-xs font-semibold uppercase tracking-widest text-on-primary-container">
                Featured Collection
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[1.2] font-medium text-on-surface">
                The Executive Welcome &amp; Onboarding Edit
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Cohesive unboxing experiences pairing custom-branded drinkware, tactile notebooks, and artisanal keepsakes in signature presentation boxes.
              </p>
              <div className="pt-2">
                <Link
                  href="/collections"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary hover:text-on-primary-container transition-colors"
                >
                  <span>Discover the Collection</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Shop by Occasion */}
      <section className="w-full bg-canvas-secondary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                02 · Curated Moments
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
                Shop by Occasion
              </h2>
            </div>
            <p className="text-sm text-text-secondary max-w-md">
              Purpose-built gifting edits tailored for every corporate milestone, celebration, and team gathering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {OCCASIONS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative h-[280px] lg:h-[300px] rounded-[20px] overflow-hidden shadow-sm"
              >
                <SiteImage
                  src={item.image}
                  alt={item.title}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-on-surface/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-on-primary">
                  <span className="text-xs font-semibold uppercase tracking-wider opacity-85">
                    {item.tag}
                  </span>
                  <h3 className="font-serif text-[22px] leading-snug font-medium mt-1">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* D. Brand Introduction */}
      <section className="w-full bg-canvas-primary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4 pr-0 lg:pr-10">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                03 · Our Philosophy
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] leading-[1.2] font-medium text-on-surface">
                Gifts that carry identity. Moments that create memories.
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                At Memory Maker, we believe corporate gifting should feel personal, tactile, and enduring. From custom-dyed canvas totes to precision-engraved awards, every piece is curated to reflect your brand’s craft and leave a lasting impression.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-secondary hover:text-on-secondary-fixed transition-colors"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden bg-pastel-sage h-[340px] lg:h-[380px] shadow-sm">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyT1KMedz5XiztUQ_RI1mN782F9ncyNqSeQqfLPHm8bW7WftPA1AKkLZmdTLShIUfUOwOn8axUqvohdHK5hu2HAJWT_ITKkHloZEuD898AY8qg0Gz8VGyFESepyJmoyvBjy7Q5XAo3aZvxrA9chyYp0g5ISDzlSuY6qJGP1Oa-kGhlIPhmQ3EOLd_QnfHW6qjh16Jx0UnsjJgzsxB2Zl24znY68VnRXxI7j0pouos"
                  alt="Tactile gifting studio desk with fabric swatches and embossed paper samples"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Featured Products (5-column desktop grid, 2-column mobile grid) */}
      <section className="w-full bg-canvas-secondary py-10" id="featured-products">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                04 · Catalogue Highlights
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
                Featured Products
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-semibold uppercase tracking-wider text-primary hover:text-on-primary-container transition-colors"
            >
              View All Products →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
            {FEATURED_PRODUCTS.map((item) => (
              <div
                key={item.title}
                className="group flex flex-col rounded-2xl bg-canvas-primary overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <Link
                  href={item.detailHref}
                  className={`relative aspect-[4/5] ${item.bg} overflow-hidden block`}
                >
                  <SiteImage
                    src={item.image}
                    alt={item.title}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 50vw, 20vw"
                  />
                </Link>
                <div className="p-4 flex flex-col flex-1 justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">
                      {item.category}
                    </span>
                    <Link href={item.detailHref}>
                      <h3 className="text-base font-semibold text-on-surface mt-1 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-on-surface-variant mt-1 line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <Link
                      href={item.detailHref}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      View Details
                    </Link>
                    <Link
                      href="/request-a-quote"
                      className="text-xs font-semibold text-secondary hover:underline"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Horizontal Brand Statement Ribbon */}
      <section className="w-full bg-pastel-warm-cream py-5 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-6 text-center">
          <p className="font-serif text-xl sm:text-2xl text-on-surface/85 tracking-wide">
            Thoughtful Gifting · Custom Merchandise · Corporate Souvenirs · Memorable Experiences
          </p>
        </div>
      </section>

      {/* G. Featured Categories */}
      <section className="w-full bg-canvas-primary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="pb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              05 · Browse by Category
            </span>
            <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
              Featured Categories
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {FEATURED_CATEGORIES.map((cat) => (
              <Link
                key={cat.title}
                href={cat.href}
                className={`group relative h-[180px] sm:h-[220px] rounded-2xl overflow-hidden ${cat.bg} shadow-sm`}
              >
                <SiteImage
                  src={cat.image}
                  alt={cat.title}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/75 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-base font-semibold text-on-primary">
                  {cat.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* H. Editorial Product Showcase */}
      <section className="w-full bg-canvas-secondary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="pb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              06 · Art-Directed Showcase
            </span>
            <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
              Crafted for Everyday Rituals
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 h-[360px] lg:h-[460px] rounded-2xl overflow-hidden bg-pastel-warm-cream relative shadow-sm">
              <SiteImage
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOKxPCB9cEDhug_DSdGfONkRkwR1R-ctmS-Dv_pFE7-v9WE73p5ylKdxRP8gnC55XZvegLMs3WWrmXi9tJUlxWF8TudzKymruzD6bV1qPBgLbhTuaf_MXHrHpiC6lNZYfvVkwPMg2HKuwT95HP7uzemPpmgxIV1qT87JmwhHQ9CyNz1n2avgVmAf3rtBo-Cv7lD0l4lvQXCVA9yEndsmzaJ9gRAE44gU5htujqRuc"
                alt="The Desk & Brew Edit"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              <div className="absolute bottom-6 left-6 bg-canvas-primary/90 backdrop-blur-md p-5 rounded-xl max-w-sm shadow-sm">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Signature Pairing
                </span>
                <h3 className="font-serif text-[24px] font-medium text-on-surface mt-1">
                  The Desk &amp; Brew Edit
                </h3>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col rounded-2xl overflow-hidden bg-pastel-lavender shadow-sm">
              <div className="relative h-[260px] overflow-hidden">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAysvxGeJ-M5uwQ-T_xZGPDv4oUD5i8UsKuCqbOtP4PVuR5WGrCQvZcUuBBWlCxUE709bBRzbfDxIOSA1JhcaSlQYO_f-aflRjRDepuNNIYWaOcWYNO3O0qBduuNi6GnHkB0cTv3cug932CNqWy6qDxN4Y0xkScf_Zk9pFkq1KMFGDq_pTD7FRUGeiLbqMkf_G6aJswEKQZtOfVZS4rqJn8KWGgEv-PboZicHqKrdg"
                  alt="Built for Teams on the Move"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1 gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                    Travel &amp; Offsite
                  </span>
                  <h3 className="font-serif text-[24px] font-medium text-on-surface mt-1">
                    Built for Teams on the Move
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                    Durable, understated travel accessories designed for leadership retreats and global conferences.
                  </p>
                </div>
                <Link
                  href="/collections"
                  className="text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                >
                  Explore Travel Edit →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-12 rounded-2xl overflow-hidden bg-pastel-sage grid grid-cols-1 md:grid-cols-12 items-center shadow-sm">
              <div className="md:col-span-7 p-8 lg:p-10 flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
                  Bespoke Packaging
                </span>
                <h3 className="font-serif text-[26px] font-medium text-on-surface">
                  Custom Sleeves, Ribbons &amp; Branded Inserts
                </h3>
                <p className="text-sm text-on-surface-variant max-w-xl leading-relaxed">
                  Every Memory Maker order can be tailored with custom colour-matched boxes, foil-stamped greeting cards, and cohesive brand storytelling.
                </p>
              </div>
              <div className="relative md:col-span-5 h-[220px] overflow-hidden">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ6TBPmStT2zC3BYBzSvxs1Ri0K-M6qN6XUrq8Qw_ZOkgPzzsejAWMMUUmqCzT6D2r3MH2jlQPhR5RhD7Jy8iaAI9aRNcLFaiBZtyEVew2zKDgh01SjviYYcC_aP3EMHKiCKRKB7tuByam8om5_u5LSR_mI1n9uIAlLII-Q2TxmZSMl-9p-gHSXsxi26kXqVeck1Ygv6oueLXS8_94eFoBQy-A_6hqr-8s5zFmLFQ"
                  alt="Custom Sleeves, Ribbons & Branded Inserts"
                  sizes="(max-width: 768px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. Signature Collections */}
      <section className="w-full bg-canvas-primary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="pb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              07 · Curated Edits
            </span>
            <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
              Signature Collections
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SIGNATURE_COLLECTIONS.map((col) => (
              <Link
                key={col.title}
                href="/collections"
                className="group rounded-2xl overflow-hidden bg-canvas-secondary shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`relative h-[240px] lg:h-[260px] overflow-hidden ${col.bg}`}>
                  <SiteImage
                    src={col.image}
                    alt={col.title}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-[22px] font-medium text-on-surface">
                    {col.title}
                  </h3>
                  <p className="text-sm text-text-secondary mt-1">{col.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* J. Our Work */}
      <section className="w-full bg-canvas-secondary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                08 · Portfolio
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface mt-1">
                Our Work
              </h2>
            </div>
            <Link
              href="/our-work"
              className="text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
            >
              View All Projects →
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-canvas-primary p-5 shadow-sm flex flex-col gap-4">
              <div className="relative h-[220px] rounded-xl overflow-hidden bg-pastel-warm-cream">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCITnImeMrXJz-62xP0-7TDS1TFsjz5Pk9vc5OgEyM-v3Y9pyDA7-4bzAEwDRXmu7DOIu4utO4TeXVNR4iv63G-qIYx8saIZEutN-Iy-5oIh324YlIe1K2UkNileleUY5Xf44h6Sed4SwqXDIwp1jFqGg4ya7AWKLsjEtgd2pcpKSaFvl57U6tepLc4d9PWen_EYaaLlu-DtvGAJVWFUWgj8sdLoBb7nKhZLUxHmm0"
                  alt="Annual Leadership Summit Kit"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  [Client Project Placeholder]
                </span>
                <h3 className="text-base font-semibold text-on-surface mt-1">
                  Annual Leadership Summit Kit
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Custom-curated 5-piece welcome hamper with embossed stationery and insulated drinkware.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-canvas-primary p-5 shadow-sm flex flex-col gap-4">
              <div className="relative h-[220px] rounded-xl overflow-hidden bg-pastel-powder-blue">
                <SiteImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAI51Cb9M99VX3zKdKwRMJdWHm9uR_Gwj6OtHPy5w0mwDY0fiVfNjSH8YC9wO_vhRcj41EHtqN7sb8DjI5iklDZWxByU-MKK84D3n-QhOje7pzr6giPB9EwO2irqacfTsV8EjH3yPl17lUtMUi93NohoabzvOA6EqxHzZJALqmHssN7XV8Xkt0KqnL9DIIzaqTvK9gwoYT6Q-021O5dPYt6tGMsAR4LHr4vnzPU9bo"
                  alt="Milestone Recognition Plaques"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  [Appreciation Certificate Placeholder]
                </span>
                <h3 className="text-base font-semibold text-on-surface mt-1">
                  Milestone Recognition Plaques
                </h3>
                <p className="text-sm text-on-surface-variant mt-1">
                  Precision-engraved walnut and brass awards delivered for regional partner appreciation.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-canvas-primary p-5 shadow-sm flex flex-col justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Approved Client Partners
                </span>
                <h3 className="text-base font-semibold text-on-surface mt-1">
                  Trusted by Growing Teams
                </h3>
                <p className="text-sm text-on-surface-variant mt-2">
                  Placeholder space for approved client logos and verified project documentation.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['[CLIENT LOGO 01]', '[CLIENT LOGO 02]', '[CLIENT LOGO 03]', '[CLIENT LOGO 04]'].map(
                  (logo) => (
                    <div
                      key={logo}
                      className="h-16 rounded-lg bg-canvas-soft flex items-center justify-center text-xs font-semibold text-text-secondary"
                    >
                      {logo}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* K. Social Impact */}
      <section className="w-full bg-canvas-primary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="rounded-2xl bg-pastel-sage/60 p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-sm">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                09 · Community &amp; Craft
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface">
                Social Impact &amp; Responsible Sourcing
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                We partner with local artisan workshops, community collectives, and eco-conscious packaging makers to ensure every gift supports livelihoods and reduces environmental footprint.
              </p>
              <div className="pt-1">
                <Link
                  href="/social-impact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary hover:underline"
                >
                  <span>Explore Our Initiatives</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            <div className="relative lg:col-span-6 h-[280px] lg:h-[320px] rounded-xl overflow-hidden bg-pastel-warm-cream shadow-sm">
              <SiteImage
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPwxuqKErcntXLDm8U4l155e7004Tb3Amdlm-R27d_Y9ATky2Y4H7CLopI9vKSeL_dy9q0OV-oP1k4JhW6zGFMV5DZxP79ZGNhz_IkIGlWYGovfWWFof8cDtn2hnEVknZxe-OpGnNdNYIud-4JGlgrMmbdDfi0Omx1tKi73WYuZ-NpQ758VXmgionkZPSmLaehaT5D0Zd7bNggq0llgyCBPIHy4ecpKT5d8XnThiE"
                alt="Artisans hand-finishing woven packaging and cotton tote bags"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* L. Digital Catalogue Callout */}
      <section className="w-full bg-canvas-secondary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="rounded-2xl bg-inverse-surface text-inverse-on-surface p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-md">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-inverse-primary">
                2025 Edition
              </span>
              <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-inverse-on-surface">
                Explore the Complete Catalogue
              </h2>
              <p className="text-base text-inverse-on-surface/80 max-w-xl leading-relaxed">
                Browse our full range of corporate gifting, custom merchandise, packaging options, and branding specifications in one interactive digital lookbook.
              </p>
              <div className="pt-2">
                <Link
                  href="/digital-catalogue"
                  className="inline-flex items-center gap-2 bg-primary-container text-on-primary px-6 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-primary transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>View Digital Catalogue</span>
                </Link>
              </div>
            </div>
            <div className="relative lg:col-span-5 h-[260px] lg:h-[280px] rounded-xl overflow-hidden bg-canvas-soft">
              <SiteImage
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_jF-mZjp_sxJI-81ngbodWiQHCuGDtqoYJfVtBOeeIKu_XpNg5Qko3Qpx65DGtZ6gxwuoohc8aZyru9azYZ7MIlpu_9nLfzkMTZytBs-qBxgII2OLyviZ1dsiIe5UrMWdJWH_7M6aoSutyHxdSIrndiRd7qbvxB9T_DiJ4izBJ5oSIPMT4GKc3Bbc97eVIpRnyf12zT8p5F5_aN3tU9HRWywMDsojo7HbLSVNr90"
                alt="Open printed lookbook and digital catalogue display"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* M. Contact CTA */}
      <section className="w-full bg-canvas-primary py-10">
        <div className="max-w-[1320px] mx-auto px-6">
          <div className="rounded-2xl bg-pastel-peach/60 p-8 sm:p-10 lg:p-14 flex flex-col items-center text-center gap-4 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Bespoke Enquiries
            </span>
            <h2 className="font-serif text-[28px] lg:text-[36px] font-medium text-on-surface">
              Have Something in Mind?
            </h2>
            <p className="text-base text-on-surface-variant max-w-xl leading-relaxed">
              Whether you are planning an upcoming conference, employee welcome programme, or festive gifting campaign, our team is ready to curate a tailored proposal.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/request-a-quote"
                className="inline-flex items-center gap-2 bg-primary-container text-on-primary px-7 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-primary transition-colors shadow-sm"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-canvas-primary text-on-surface px-7 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-canvas-soft transition-colors shadow-sm"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
