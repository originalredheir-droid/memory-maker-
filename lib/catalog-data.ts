export interface GlazeOption {
  name: string;
  hex: string;
}

export interface CatalogueProduct {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  image: string;
}

export interface ProductItem extends CatalogueProduct {
  sku: string;
  category:
    | 'Bags & Totes'
    | 'Gifts and Souvenirs Sets'
    | 'Stationery & Folios'
    | 'Custom Merchandise'
    | 'Wedding Gifts';
  occasions: string[];
  material: string;
  customisation: string[];
  badge: string;
  pastelBg: string;
  moq: number;
  moqLabel: string;
  leadDays: number;
  leadLabel: string;
  description: string;
  longDescription: string;
  gallery: string[];
  glazes?: GlazeOption[];
  brandingRange: string;
  packagingNote: string;
  guildNote?: {
    title: string;
    body: string;
  };
  specs: {
    material: { label: string; value: string }[];
    dimensions: { label: string; value: string }[];
    care: { label: string; value: string }[];
  };
}

export interface CaseStudyItem {
  id: string;
  category: string;
  filterKeys: string[];
  tag: string;
  volume: string;
  title: string;
  description: string;
  materials: string[];
  pastelBg: string;
  image: string;
}

export interface LookbookSpread {
  id: string;
  pageNumber: string;
  chapter: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: { label: string; value: string }[];
  featuredCategoryPath: string;
  featuredCategoryLabel: string;
  primaryImage: string;
  secondaryImage: string;
  accentBg: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'heavyweight-organic-canvas-tote',
    sku: 'MM-BG-019',
    title: 'Heavyweight Organic Canvas Tote',
    category: 'Bags & Totes',
    categorySlug: 'bags-and-accessories',
    occasions: ['Employee Welcome', 'Annual Summit & Gala', 'Client Appreciation'],
    material: 'GOTS Organic Cotton',
    customisation: ['Water-Based Silkscreen', 'Blind Debossing'],
    badge: 'Eco-Dyed Organic',
    pastelBg: 'bg-pastel-powder-blue',
    moq: 50,
    moqLabel: '50 units',
    leadDays: 10,
    leadLabel: '10 days',
    description:
      '380 GSM combed organic cotton with reinforced cross-stitched handles and silk-screen badge.',
    longDescription:
      'Woven from GOTS-certified 380 GSM organic cotton canvas by women-led sewing collectives, designed for conference carry and everyday utility.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCaIyRjiaYCO4gy56d2zt8ovHW2wFgzYGTbzMmBFFyEwcrY412i4jasJ0LQsxKvFbUygf95r4qUMUzRc24u2SIMmzlje25u-qDMhn9ex2x40MgvvVTauReQYozQ-G2yoUB6aPrbdmFUyzEoT44LkWrTNaDTMabOi4lJFpj3hM-VDAUVsEv4GOUcOKA8v1jOJ_qO_zeMNZInRcqQbzNOiZjIS5_FIT5FByoGSl5X01w',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCaIyRjiaYCO4gy56d2zt8ovHW2wFgzYGTbzMmBFFyEwcrY412i4jasJ0LQsxKvFbUygf95r4qUMUzRc24u2SIMmzlje25u-qDMhn9ex2x40MgvvVTauReQYozQ-G2yoUB6aPrbdmFUyzEoT44LkWrTNaDTMabOi4lJFpj3hM-VDAUVsEv4GOUcOKA8v1jOJ_qO_zeMNZInRcqQbzNOiZjIS5_FIT5FByoGSl5X01w',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBu_DTuR-NoQScxJkdVSEFnlpuROrCOKROPO6ryxeS_jfclurIiw35hwB7fLtIQowYk_N1QVzCiWRKzEJBAOSh2SvQ39gktVWFCr2BmaHvQ7YHd_wp6ySRyDS_huTbJulA6b86blO7W4XqYcct_58FGu8j-shA_Bik8M33Omg1d-ZRkJeOINIfb9SwKo1SUAHLEHTT_q1msukyHcJfzi9Iezo7BgLpi0gD9xyXTJiI',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCKRMhrwpRpWQGhro2EkAWuyBQOSF31crg7sKbc8gvxYmzVQprZGbiDCOU81eXxeEZW2q6VJMPGREN26WcujrpzbkiOiBLQJ2-wpuiEPcXmTEHqE4o-5LgVYXEoK6PMFu5UGqfYM_eGfB-P9YgYtxWT9wWJVuiKd0MMw2u_c9tXiMU7AFlNRrqBpPy5SxHEisSNN1Yx1Z9YO4StNScJeBvey2Oa6sS9sRUZ6MndoI8',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDC66XVTladiOhr1mlqDCzx7Icqf9RAq3471EmVKymgKXdgXyeUvmxFhskvXGpkkQmfuqC1NK1kW1MyRzp6cHHrZD-Zbp2ye4uSQctw8Vi53wJlm10IOIgkLa5MKCHJHueEiyGhTSc67o4SSHWz7HeVCGPpUI1JaTsZ6xjdXPwOw5nDCtOQMS6sAFaDU2fffWcywiVz8GZeQViibxjmeFrmM-6SJgIr5rwZJ89Y2zQ',
    ],
    glazes: [
      { name: 'Unbleached Natural Ecru', hex: '#EDE6D8' },
      { name: 'Botanical Powder Blue', hex: '#BFD2E5' },
      { name: 'Warm Terracotta Wash', hex: '#D88265' },
      { name: 'Charcoal Slate', hex: '#3F444B' },
    ],
    brandingRange: 'Water-Based Silkscreen, Woven Label, Satin Stitch Embroidery',
    packagingNote: 'Folded in unbleached kraft belly band or calico drawstring',
    specs: {
      material: [
        { label: 'Fabric Weight', value: '380 GSM Combed Canvas' },
        { label: 'Certification', value: 'GOTS Certified Organic Cotton' },
        { label: 'Dye Process', value: 'Azo-Free Botanical & Pigment Dyes' },
        { label: 'Stitching', value: 'Reinforced Cross-Box Handle Seam' },
      ],
      dimensions: [
        { label: 'Height × Width', value: '410 mm × 370 mm' },
        { label: 'Base Gusset', value: '110 mm full gusset' },
        { label: 'Handle Drop', value: '280 mm shoulder clearance' },
        { label: 'Load Capacity', value: 'Tested up to 14 kg' },
      ],
      care: [
        { label: 'Wash Instructions', value: 'Cold gentle wash, line dry' },
        { label: 'Interior Pocket', value: 'Zippered key & card pouch' },
        { label: 'Origin', value: 'Women-Led Stitching Collective' },
        { label: 'Plastic Content', value: '0% synthetic poly liners' },
      ],
    },
  },
  {
    slug: 'sculpted-walnut-brass-plaque',
    sku: 'MM-AW-011',
    title: 'Sculpted FSC Walnut & Brushed Brass Plaque',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    occasions: ['Annual Summit & Gala', 'Leadership Retreat', 'Client Appreciation'],
    material: 'FSC Reclaimed Hardwoods',
    customisation: ['Laser Precision Etch', 'Metallic Foil Stamping'],
    badge: 'Artisan Joinery',
    pastelBg: 'bg-pastel-warm-cream',
    moq: 15,
    moqLabel: '15 units',
    leadDays: 15,
    leadLabel: '15 days',
    description:
      'Sustainably milled black walnut with hand-beveled chamfers and laser-inscribed brass plate.',
    longDescription:
      'Architectural milestone recognition monolith turned from FSC-certified timber and sealed with organic beeswax, paired with a brushed brass nameplate.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtEjRJlM01Ohiev1HJs1iqE3TIBUjrWWEadLggawLRQVV1D_Ay4WIfXZv4BzPyHZnN5T6YsLXug83eYB0d2nv7_iEr5p6KwMRcHGn80S3oKImDYrlflymjFDsNEe_vWvCy0hTTcfsJ8w2DsqXGpqgRnv7iovPsiYkDTsaG_fV58JOYhOZaGiO1kFx66e8auf3JDry2-2SLkGYfTVkoNkum0kjDzZUevJSCLOYY_VY',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtEjRJlM01Ohiev1HJs1iqE3TIBUjrWWEadLggawLRQVV1D_Ay4WIfXZv4BzPyHZnN5T6YsLXug83eYB0d2nv7_iEr5p6KwMRcHGn80S3oKImDYrlflymjFDsNEe_vWvCy0hTTcfsJ8w2DsqXGpqgRnv7iovPsiYkDTsaG_fV58JOYhOZaGiO1kFx66e8auf3JDry2-2SLkGYfTVkoNkum0kjDzZUevJSCLOYY_VY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcL136RqLVdweG7RxtbtOV5abxcjVMJ75o9s7c3hf1_lpgn3rqDvINAX76sXfVXRVN98p1xyD37PcZ3FVRfzQamzpIBJtDK5eY2wWnLUX4bILgPfMeuJHDwf4xrkEzRx6wu-PYX-X5WCmu3SLitusiimJznnMt65GRyP8ZU5hbUQ-4_XzzDdgWT9J13TO3gSW69mV55cOlzNJPXUxe5ABG8R-yobeedF0IzoainWtTCvPqfZDhqcni',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBwz6Jpo-2M-tj88pPol6peUg6YW3ZXVOhkVFJwKppQTkg-I999h48Phfo42XzaZFwDob5wnKY7Advi_TpHKs80mJbQfILQecs3VwZnC9RJE4_Sjk0cbTwsMM1inm4G2rA3oXjlly5zUH-tYjJCjHDGKMaQOXFUrBWT1fG76YRibCdwvQGBEpwAurZ6C_oStQUU7mHbTB1VdsX95cS_pxKffH4Uc8Tzx4ra1LSm794',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDl_yfyg2PyeH6fxPWfpGd7-pf_oTo1xArLDGgZEiJcrb7TRtL2hPpW3217yHdiGjFCBEUXyz8GSzffifG79ox0OaxUHXv1fzQtOj2dL4DkunviZVcCDDePxr9SmnDumcdUJUzJnyu8azgZ1uHcnCZs5YMI8zhe8KcYdzYGkTWBztIwHSMnVL4W--Z0bulZu4Kn7I47LytDJj7Nh7zbQY5o7Kveb2X-na-Ym4UkbxE2Ims7oUpOHnos',
    ],
    glazes: [
      { name: 'Seasoned Black Walnut', hex: '#5A3E2B' },
      { name: 'Reclaimed Teak', hex: '#8A5B36' },
      { name: 'Smoked Ashwood', hex: '#4B4845' },
    ],
    brandingRange: 'Individual Recipient Laser Engraving, Brass Plate Inlay',
    packagingNote: 'Custom die-cut corrugated presentation sleeve with velvet dust bag',
    specs: {
      material: [
        { label: 'Timber Source', value: 'FSC Certified Salvaged Hardwood' },
        { label: 'Metal Accent', value: '2mm Brushed Solid Brass' },
        { label: 'Surface Seal', value: 'Organic Beeswax & Linseed Oil' },
        { label: 'Resin Content', value: 'Zero Acrylic or Plastic Resins' },
      ],
      dimensions: [
        { label: 'Height', value: '210 mm sculptural profile' },
        { label: 'Base Footprint', value: '95 mm × 55 mm' },
        { label: 'Weight', value: '790 g balanced monolith' },
        { label: 'Personalisation', value: 'Variable individual recipient names' },
      ],
      care: [
        { label: 'Finish Care', value: 'Wipe with dry soft microfiber cloth' },
        { label: 'Guild Origin', value: 'Saharanpur Joinery Collective' },
        { label: 'Setup Lead', value: 'Includes pre-production brass proof' },
        { label: 'MOQ', value: '15 individually named awards' },
      ],
    },
  },
  {
    slug: 'curated-executive-welcome-hamper',
    sku: 'MM-GS-104',
    title: 'Curated Executive Welcome Hamper Box',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    occasions: ['Employee Welcome', 'Leadership Retreat', 'Client Appreciation'],
    material: 'Lead-Free Stoneware',
    customisation: ['Blind Debossing', 'Metallic Foil Stamping', 'Water-Based Silkscreen'],
    badge: 'Bespoke Packaging',
    pastelBg: 'bg-pastel-butter-yellow',
    moq: 25,
    moqLabel: '25 units',
    leadDays: 14,
    leadLabel: '14 days',
    description:
      'Magnetic gift box, artisan ceramic tumbler, linen journal, single-origin coffee drip bags, and custom card.',
    longDescription:
      'A complete executive unboxing suite designed for seamless onboarding and VIP partner appreciation, packed in FSC-certified pulp trays with letterpress welcome stationery.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDAJZ8kVykWh8HICliq-QTwSYvrruhSOo4JpCuVddbkEE9CCOK6DPuZHk9NawGcFs4MTnlGVZLIoMT4OhEOpcwkMiMKFjHUS3ccBemVVo3t0s_vXfsck7T3uYue6u6-U3IDepbkCyUflb05sJNBh9rXJTXlZYGgvCMwPJlCjwXHahiY2-U2KyesvRl11wV03OmXGA99VnzDyEWlEfc71zXkvdBR8SQHSGRJ4n5FFHiO_UK35i9nE-XZ',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDAJZ8kVykWh8HICliq-QTwSYvrruhSOo4JpCuVddbkEE9CCOK6DPuZHk9NawGcFs4MTnlGVZLIoMT4OhEOpcwkMiMKFjHUS3ccBemVVo3t0s_vXfsck7T3uYue6u6-U3IDepbkCyUflb05sJNBh9rXJTXlZYGgvCMwPJlCjwXHahiY2-U2KyesvRl11wV03OmXGA99VnzDyEWlEfc71zXkvdBR8SQHSGRJ4n5FFHiO_UK35i9nE-XZ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA9nznNiDhV_tsgPhjSKQo_eziEHv6QgIElC_HdNsfHVxqnmHE7eAD74IDqnD1oxHQZ4MZQRrrKCINyr_kBoDjIGrGVCffARXegS6XAPidI2AfiNhWm0gZO-nc07p82uN-4-vGH1YMD2PQ-0-6a3kEN3P4kdMLk_mIqU_n9FS_8Sg7Cmyz_xtItt6FenFY8S11bokZRWMWyK37Cbr4RL1E92m7MKCY6n6RCs3QN43g',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBWaFZ5nw8o6-hAKf4E1UsbE4Ztqu8SfiuwW6YLCIp_X5w6heGQArbrjNgxYCV4EMmzBKe2u6HGrioiXnGNas6Tn2Y5cTRiKV9TMmTCwL95x0UBAGes5QwdPkXagCIe1BXNixKEC2Cs74gXlTP9PZv_KMykJCHmYxcaCZnwiwEUs-oKbOEi1e-HsnFbou3Pp4ssGjOM4ehRaV5EWATHD3Cxefg4oOX3RXnD1NuvrsBMOtCv6rnXdRIW',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBe0XllC7iiyq-o0PkzumsLpAAV7Hsn9oFJ848Pq4_NeOD5uHMOFFbvCP3UqVcQ55rlMu_Lbs8ONttYG6dQazhC729fKRgivI9enkkusUjZ3KLaMp7oabbV9rWw07NsFUtF59PmRekuTnQqO1BEksECU_r5g66_pzpEXckoS3gFhOjAb06iE12NeqrO0mLS43v_KjcHYZk4HEzvsSxL785uOV934UZl05D3Bq1QQTE',
    ],
    brandingRange: 'Custom Rigid Box Foil, Ribbon Match, Variable Welcome Card',
    packagingNote: 'Includes compostable kraft crinkle nest and magnetic closure box',
    specs: {
      material: [
        { label: 'Outer Box', value: 'FSC 1200gsm Rigid Greyboard' },
        { label: 'Inner Cradle', value: 'Molded Biodegradable Pulp' },
        { label: 'Stationery', value: '350gsm Cotton Letterpress Card' },
        { label: 'Consumables', value: 'Small-Batch Single-Origin Drip' },
      ],
      dimensions: [
        { label: 'Box Footprint', value: '320 mm × 260 mm × 105 mm' },
        { label: 'Contents', value: '4 Curated Everyday Objects' },
        { label: 'Gross Weight', value: '1.45 kg ready-to-ship' },
        { label: 'Transit Rating', value: 'Drop-tested for global courier' },
      ],
      care: [
        { label: 'Customisation', value: 'Pantone-matched sleeve & ribbon' },
        { label: 'Multi-Drop', value: 'Direct residential fulfillment ready' },
        { label: 'Plastic-Free', value: '100% curbside recyclable box' },
        { label: 'Lead Window', value: '12–14 business days' },
      ],
    },
  },
  {
    slug: 'travel-tech-duffel-companion-set',
    sku: 'MM-CM-208',
    title: 'Travel Tech & Duffel Companion Set',
    category: 'Custom Merchandise',
    categorySlug: 'custom-merchandise',
    occasions: ['Leadership Retreat', 'Annual Summit & Gala', 'Employee Welcome'],
    material: 'GOTS Organic Cotton',
    customisation: ['Water-Based Silkscreen', 'Laser Precision Etch'],
    badge: 'Weatherproof Canvas',
    pastelBg: 'bg-pastel-powder-blue',
    moq: 50,
    moqLabel: '50 units',
    leadDays: 18,
    leadLabel: '18 days',
    description:
      'Waxed heavy canvas weekend duffel, lined electronics clutch, and stainless insulated 500ml flask.',
    longDescription:
      'Engineered for executive retreats and offsites, pairing a weatherproof navy canvas weekender with brushed metal hardware and an insulated canteen.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPSJVZ_C7IeQmyR8pqSxF_dgofIzPFqMScqUTnb0ugQTuUERSB35l6KLlTy9j1ojLoiKSZIAchKS6eia9yVZ1nA1XWqnyLuz1pl5UGiv9J14-tF5Vr4FnPYv8yUJRT4abbcnMMrcG_uJ94a2xbJohAbEXdfDPuLMZe2Z44Ia9x4c-QR0OEyZqtLGL0cSzBcpqfPtxd8sZwP2avQHjOiyvgW3wIaho8kcpNyEcXsXU',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPSJVZ_C7IeQmyR8pqSxF_dgofIzPFqMScqUTnb0ugQTuUERSB35l6KLlTy9j1ojLoiKSZIAchKS6eia9yVZ1nA1XWqnyLuz1pl5UGiv9J14-tF5Vr4FnPYv8yUJRT4abbcnMMrcG_uJ94a2xbJohAbEXdfDPuLMZe2Z44Ia9x4c-QR0OEyZqtLGL0cSzBcpqfPtxd8sZwP2avQHjOiyvgW3wIaho8kcpNyEcXsXU',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDzukkRc-Z-tNi8QIU8FraBlbXiW02cL_g7CVIr78bCt9X4dexaBE7LakwraEOGUvhDnDbvnt1xJfyYfkn6Qh4dDHkzqiGzzNnIquhVYhgoKyetEF3U2PYe2E0MWc04uMK299XyzVNcLZVHQAa0gE7ZdL-axX9Z2sqdwkvUH8YhGC4v_S7a8t1YftdAj1lcuXSjDo9V7OfZXmRX6xc-a-Kgj75aTQa8LEJNmIG0Hz89_AvH6C8fGSFA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAwlGnGamm5SvsYcz5u0DTgymibVNrnt4z0ValQq1PhnEBQGhzX3dZzPR3Am8FegbmSTAGjmh6jNJXeGjysf6FIlBpB_Jd8Jdinxu3RPaNt-KQNWbGLi1itgG52lLaymxBRYV7C4SSNJ6VbKDeh3vCNyRATBWtpixmh81no3XYlB1IzbP5ECfXuw4eJYkOS72u_KBFmhx03syYrY2J1IN3GpUH7r-kMT6f6FzzEtUk',
    ],
    brandingRange: 'Woven Patch, Leather Tag Deboss, Laser Flask Engraving',
    packagingNote: 'Packed inside breathable organic cotton dust sack',
    specs: {
      material: [
        { label: 'Duffel Shell', value: '16oz Waxed Cotton Canvas' },
        { label: 'Hardware', value: 'Antique Matte Brass Buckles' },
        { label: 'Flask Body', value: '18/8 Double-Wall Recycled Steel' },
        { label: 'Trim', value: 'Vegetable-Tanned Saddle Straps' },
      ],
      dimensions: [
        { label: 'Cabin Size', value: '480 mm × 260 mm × 240 mm' },
        { label: 'Volume', value: '30 Liters carry-on compliant' },
        { label: 'Flask Capacity', value: '500 ml / 24h Cold, 12h Hot' },
        { label: 'Pouch Slots', value: '6 padded cable & adapter bays' },
      ],
      care: [
        { label: 'Weatherproofing', value: 'Natural dry-wax water resistance' },
        { label: 'Cleaning', value: 'Spot clean with damp cloth' },
        { label: 'Warranty', value: '2-year seam & zipper guarantee' },
        { label: 'Production', value: '18 business days standard' },
      ],
    },
  },
  {
    slug: 'refillable-vegan-leatherette-journal',
    sku: 'MM-ST-067',
    title: 'Refillable Vegan Leatherette Journal',
    category: 'Stationery & Folios',
    categorySlug: 'stationery-and-office',
    occasions: ['Employee Welcome', 'Annual Summit & Gala', 'Client Appreciation'],
    material: 'Vegan Leatherette',
    customisation: ['Blind Debossing', 'Metallic Foil Stamping'],
    badge: 'Sustainably Sourced',
    pastelBg: 'bg-pastel-lavender',
    moq: 50,
    moqLabel: '50 units',
    leadDays: 10,
    leadLabel: '10 days',
    description:
      '192 pages of acid-free dotted paper, expansion pocket, and blind monogrammed front cover.',
    longDescription:
      'Hand-bound refillable notebook with crisp blind-debossed cover branding, back pocket for cards, and smooth fountain-friendly paper.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCHCfPQoSZIUQdLBibk9WTRcN0TZNZmZwU1ritOR7QArrYeAdCn1f9wvxePx2rMqIM4Vq1AXC-BhD8dGCcCSJin2c56IubxTjHF3R5zXZjRvFVFPMIFuSzRWsoXlI5coW-XghGCXogVrhDYZJFaUVfTDIeI7IZuoyihqaTALdwHEFivuXFIgJ67nM5nKb7voCQF-_9k5C9N3CgwDHdYmLOuoJn6SFqSnn2XfK3wmKA',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCHCfPQoSZIUQdLBibk9WTRcN0TZNZmZwU1ritOR7QArrYeAdCn1f9wvxePx2rMqIM4Vq1AXC-BhD8dGCcCSJin2c56IubxTjHF3R5zXZjRvFVFPMIFuSzRWsoXlI5coW-XghGCXogVrhDYZJFaUVfTDIeI7IZuoyihqaTALdwHEFivuXFIgJ67nM5nKb7voCQF-_9k5C9N3CgwDHdYmLOuoJn6SFqSnn2XfK3wmKA',
    ],
    brandingRange: 'Blind Deboss, Metallic Foil, Custom Belly Band',
    packagingNote: 'Individual unbleached parchment wrap',
    specs: {
      material: [
        { label: 'Cover', value: 'Soft-Touch Vegan Leatherette' },
        { label: 'Leaves', value: '192 Pages FSC Acid-Free Ivory' },
        { label: 'Weight', value: '100 GSM zero-bleed stock' },
        { label: 'Spine', value: 'Reinforced Lay-Flat Thread Sewn' },
      ],
      dimensions: [
        { label: 'Format', value: 'A5 (148 mm × 210 mm)' },
        { label: 'Grid Style', value: 'Dotted 5mm or Clean Ruled' },
        { label: 'Imprint Area', value: '90 mm × 60 mm front cover' },
        { label: 'Net Weight', value: '310 g' },
      ],
      care: [
        { label: 'Refills', value: 'Standard A5 insert compatible' },
        { label: 'Ribbons', value: 'Dual satin page markers' },
        { label: 'Express', value: '7–10 day rush eligible' },
        { label: 'MOQ', value: '50 units per colourway' },
      ],
    },
  },
  {
    slug: 'thermal-insulated-travel-tumbler',
    sku: 'MM-DW-112',
    title: 'Thermal Insulated Travel Tumbler',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    occasions: ['Employee Welcome', 'Corporate Events', 'Festive & Year-End'],
    material: 'Recycled Steel',
    customisation: ['Laser Precision Etch', 'Water-Based Silkscreen'],
    badge: 'Copper Insulation',
    pastelBg: 'bg-pastel-warm-cream',
    moq: 50,
    moqLabel: '50 units',
    leadDays: 7,
    leadLabel: '7 days',
    description:
      '18/8 food-grade stainless steel with ceramic interior coating to preserve genuine espresso notes.',
    longDescription:
      'Double-wall vacuum insulated tumbler in matte powder coat with ceramic-lined interior for pure coffee flavor and crisp 360-degree laser etching.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4uTAqjbwgKfFweP7PE9Dvc5HBZcFor97Nk5A_CetyiBEX4ZHKV1_yGdqG0RJayt8U7wZIaukPbKh0xGysZZildlIKt0YcQl2kbhQLVXNTtaPGdCJUtPPAJnlJKfRK021AU5IeSrOm3xlfsPMHsRMErPmSVo_u3Bucq0DwJFB0DeQySiFuXTm7xp-4HoF32Us3CTXOccu7QI5fyL5ZfomVNBuxnnbCa3WcRn8Dn_I',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4uTAqjbwgKfFweP7PE9Dvc5HBZcFor97Nk5A_CetyiBEX4ZHKV1_yGdqG0RJayt8U7wZIaukPbKh0xGysZZildlIKt0YcQl2kbhQLVXNTtaPGdCJUtPPAJnlJKfRK021AU5IeSrOm3xlfsPMHsRMErPmSVo_u3Bucq0DwJFB0DeQySiFuXTm7xp-4HoF32Us3CTXOccu7QI5fyL5ZfomVNBuxnnbCa3WcRn8Dn_I',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBIPHyy2A2gCuBjy8tMHYCUHLnPvdWQbYu98OGeL9r8F5AKSCVPiGe7-MujDWzOrQmWPDePx_c1TQcIfUQOuKrWT6-9aHjLTyXGBuNsAD_7amY74KFSaQd2HGUp6NdHCFFz-Im5Yf33UdQJO8hOEdBzOJ9Ej5D72iZ_4wsmGtwqJ0HKVSPs-I1EbNeaXpRJeCXdiijk8KZAoOETZHS4X_g4a5O50KE9mUqLKLcZ4Cw',
    ],
    brandingRange: 'Precision Fiber Laser Etch, Seamless Rotary UV Print',
    packagingNote: 'Recycled kraft cylinder tube with story wrap',
    specs: {
      material: [
        { label: 'Outer Shell', value: '18/8 Food-Grade Stainless Steel' },
        { label: 'Inner Lining', value: 'True-Taste Ceramic Barrier' },
        { label: 'Finish', value: 'Scratch-Resistant Matte Powder' },
        { label: 'Lid', value: 'BPA-Free Tritan Sip Closure' },
      ],
      dimensions: [
        { label: 'Volume', value: '355 ml / 12 oz' },
        { label: 'Height', value: '148 mm (Cup-holder fit)' },
        { label: 'Thermal Hold', value: '8h Hot / 16h Cold' },
        { label: 'Net Weight', value: '275 g' },
      ],
      care: [
        { label: 'Express Ready', value: '7-day Express Tier dispatch' },
        { label: 'Hand Wash', value: 'Recommended to preserve matte coat' },
        { label: 'Cup-Holder', value: 'Fits standard automotive bays' },
        { label: 'MOQ', value: '50 units' },
      ],
    },
  },
  {
    slug: 'geometric-brass-desk-monument',
    sku: 'MM-AW-038',
    title: 'Geometric Brass Desk Monument',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    occasions: ['Client Appreciation', 'Annual Summit & Gala', 'Festive & Year-End'],
    material: 'Cast Brass & Copper',
    customisation: ['Laser Precision Etch'],
    badge: 'Solid Cast Brass',
    pastelBg: 'bg-pastel-butter-yellow',
    moq: 20,
    moqLabel: '20 units',
    leadDays: 14,
    leadLabel: '14 days',
    description:
      'Weighted architectural paperweight with hand-buffed mirror edges and subtle laser underside crest.',
    longDescription:
      'Precision sand-cast solid brass desk monument with hand-chamfered planes and concealed laser-engraved underside dedication.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9HrCtGaglIAWIzyHF2xcsL8xEKGwGLLCF3oKnObbJ100YCNaI511VuUm5S-7n5no_0tU7Izy95uYAOENd2fJHEkABgeJlAxPeU706fYZlrTKt_9q_2BMjsVAir_K43jB_5UlYkDnapw0KAtYvX1fXj-VA99k6K_CNvUTY7a326KUhlHAGIdN5Ws3RhZKJDGYNnGWevYTF7q6Y_mEYck6r49bwLq_rUdOz4Ez-gjA',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9HrCtGaglIAWIzyHF2xcsL8xEKGwGLLCF3oKnObbJ100YCNaI511VuUm5S-7n5no_0tU7Izy95uYAOENd2fJHEkABgeJlAxPeU706fYZlrTKt_9q_2BMjsVAir_K43jB_5UlYkDnapw0KAtYvX1fXj-VA99k6K_CNvUTY7a326KUhlHAGIdN5Ws3RhZKJDGYNnGWevYTF7q6Y_mEYck6r49bwLq_rUdOz4Ez-gjA',
    ],
    brandingRange: 'Micro Laser Etch on Base or Facet',
    packagingNote: 'Felt-lined rigid presentation box',
    specs: {
      material: [
        { label: 'Alloy', value: 'Solid Architectural C360 Brass' },
        { label: 'Craft', value: 'Traditional Sand Cast & Hand Buff' },
        { label: 'Coating', value: 'Micro-wax living patina finish' },
        { label: 'Base Pad', value: 'Natural Cork Desk Protector' },
      ],
      dimensions: [
        { label: 'Diameter', value: '74 mm faceted polyhedron' },
        { label: 'Weight', value: '485 g substantial hand feel' },
        { label: 'Engraving Area', value: '35 mm × 20 mm' },
        { label: 'MOQ', value: '20 numbered units' },
      ],
      care: [
        { label: 'Patina', value: 'Develops warm natural character' },
        { label: 'Polish', value: 'Buff with included cotton cloth' },
        { label: 'Lead Time', value: '14 working days' },
        { label: 'Custom Box', value: 'Foil-stamped lid available' },
      ],
    },
  },
  {
    slug: 'linen-tech-cord-organizer-roll',
    sku: 'MM-BG-053',
    title: 'Linen Tech Cord Organizer Roll',
    category: 'Bags & Totes',
    categorySlug: 'bags-and-accessories',
    occasions: ['Employee Welcome', 'Leadership Retreat'],
    material: 'GOTS Organic Cotton',
    customisation: ['Blind Debossing', 'Water-Based Silkscreen'],
    badge: 'GOTS Certified',
    pastelBg: 'bg-pastel-powder-blue',
    moq: 50,
    moqLabel: '50 units',
    leadDays: 12,
    leadLabel: '12 days',
    description:
      'Natural unbleached linen with supple leather tie-down cords and individual cable slots.',
    longDescription:
      'Woven unbleached flax linen organizer roll stitched with vegetable-tanned leather loops for chargers, earbuds, and travel adapters.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAb0tIvxKV-WoRARwdVHc4HqYI4b8zefQZE7kZ3OGDCsbPX9fKNI1zwvmSFdGcgF5-a7dG6l-K68mef5ZcmmEE8mIQDgwbi3ONYkw8IjMl8S4kx2OeikEnSQ2Yb3CBtdJAYNEEv-NNcVwi79YurF1rEZ8r_ELr9Oy6cv_IhOHpdDiSAB0weHB-6qNGaKOycsTPX1bbcsz_rLtS8-8qfoOHHdZdfBM4DA5MqEHGriRU',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAb0tIvxKV-WoRARwdVHc4HqYI4b8zefQZE7kZ3OGDCsbPX9fKNI1zwvmSFdGcgF5-a7dG6l-K68mef5ZcmmEE8mIQDgwbi3ONYkw8IjMl8S4kx2OeikEnSQ2Yb3CBtdJAYNEEv-NNcVwi79YurF1rEZ8r_ELr9Oy6cv_IhOHpdDiSAB0weHB-6qNGaKOycsTPX1bbcsz_rLtS8-8qfoOHHdZdfBM4DA5MqEHGriRU',
    ],
    brandingRange: 'Debossed Leather Tab, Woven Inside Label',
    packagingNote: 'Tied with waxed cotton cord & story tag',
    specs: {
      material: [
        { label: 'Body', value: 'Unbleached Heavy Flax Linen' },
        { label: 'Loops', value: 'Vegetable-Tanned Bridle Straps' },
        { label: 'Lining', value: 'Soft Brushed Organic Twill' },
        { label: 'Closure', value: 'Wrap Leather Tie Cord' },
      ],
      dimensions: [
        { label: 'Unrolled', value: '360 mm × 210 mm' },
        { label: 'Rolled', value: '210 mm × 75 mm' },
        { label: 'Bays', value: '5 cord loops + 1 zip pocket' },
        { label: 'Weight', value: '165 g' },
      ],
      care: [
        { label: 'Care', value: 'Spot clean gently' },
        { label: 'Plastic-Free', value: '100% natural fibers & metal zip' },
        { label: 'Lead Time', value: '12 business days' },
        { label: 'MOQ', value: '50 units' },
      ],
    },
  },
  {
    slug: 'seed-paper-certificate-folio',
    sku: 'MM-ST-091',
    title: 'Seed Paper Certificate Folio',
    category: 'Stationery & Folios',
    categorySlug: 'stationery-and-office',
    occasions: ['Annual Summit & Gala', 'Client Appreciation', 'Employee Welcome'],
    material: 'Plantable Seed Paper',
    customisation: ['Blind Debossing', 'Water-Based Silkscreen'],
    badge: 'Plantable Paper',
    pastelBg: 'bg-pastel-sage',
    moq: 100,
    moqLabel: '100 units',
    leadDays: 7,
    leadLabel: '7 days',
    description:
      '100% recycled cotton seed paper embedded with wild bee-friendly flowers. Letterpress debossed.',
    longDescription:
      'Hand-deckled cotton rag paper infused with viable wildflower seeds and deep letterpress impression—designed to be planted after your event.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDsHlsHkuZUL-CpXHc3sMOIn602znNt2S3VAhUFNbXLBfO6pC_4e_6rj92VM__MWWGTGWEgCOHcimrLCdEegqERAYoRnLD9zRRHeevaCeTiPcVbqCtbsIwp6dQt8sDzru9cuZCciWv7GeSzNE1YQVYSSrlAauNC-lFmdXQ4LXu8kVw6BOVvrrjSTdLnJtkR5uV4cCbgB2Rzu1kivvijsH5kMw6pkmOnAWQvrZxPuqc',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDsHlsHkuZUL-CpXHc3sMOIn602znNt2S3VAhUFNbXLBfO6pC_4e_6rj92VM__MWWGTGWEgCOHcimrLCdEegqERAYoRnLD9zRRHeevaCeTiPcVbqCtbsIwp6dQt8sDzru9cuZCciWv7GeSzNE1YQVYSSrlAauNC-lFmdXQ4LXu8kVw6BOVvrrjSTdLnJtkR5uV4cCbgB2Rzu1kivvijsH5kMw6pkmOnAWQvrZxPuqc',
    ],
    brandingRange: 'Letterpress Blind Impression, Soy-Ink Print',
    packagingNote: 'Flat-packed in recycled kraft archival sleeves',
    specs: {
      material: [
        { label: 'Paper Base', value: '100% Post-Consumer Cotton Rag' },
        { label: 'Seeds', value: 'Viable Wildflower & Marigold Mix' },
        { label: 'Inks', value: 'Zero-VOC Vegetable Soy Pigments' },
        { label: 'Edges', value: 'Natural Artisan Deckled Finish' },
      ],
      dimensions: [
        { label: 'Folio Size', value: '220 mm × 305 mm (A4+)' },
        { label: 'Weight', value: '320 GSM heavy stock' },
        { label: 'Express Lead', value: '7 working days' },
        { label: 'MOQ', value: '100 folios' },
      ],
      care: [
        { label: 'Planting', value: 'Soak, cover with 5mm soil & water' },
        { label: 'Germination', value: '7–14 days in warm sunlight' },
        { label: 'Shelf Life', value: '24 months cool dry storage' },
        { label: 'Impact', value: 'Zero tree fiber used' },
      ],
    },
  },
  {
    slug: 'tea-raw-honey-sensory-ritual-box',
    sku: 'MM-GS-119',
    title: 'Tea & Raw Honey Sensory Ritual Box',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    occasions: ['Festive & Year-End', 'Client Appreciation'],
    material: 'Lead-Free Stoneware',
    customisation: ['Laser Precision Etch', 'Metallic Foil Stamping'],
    badge: 'Single-Estate',
    pastelBg: 'bg-pastel-peach',
    moq: 30,
    moqLabel: '30 units',
    leadDays: 14,
    leadLabel: '14 days',
    description:
      'Organic whole-leaf loose tea tins, small-batch clover honey, hand-carved wooden dipper, and clay cup.',
    longDescription:
      'A serene festive and client appreciation hamper uniting single-estate whole-leaf tea, wild raw honey, carved beechwood dipper, and ceramic teacup in a timber-accented box.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC9RSS_YKYQPE0idnnxlnmjEsxnxkmeh06ded1kMsXE1ljmeVSVJyvYQLfkWAVIIXSs9fWAN_-R1m7RYsk08CTjqOsVjdNmhqdyiocXDvv5iKjber_CWY60H9UOApFEPLBFJI4Yvk8ikvHQKuC-X_CDYa6Z2fC5haO5G9DDAKoQQhpNIsVa_Z6C-cy7IkEvJVWQPfH4YK9iYtbK-WFIWIvv8FfwtLZkLlMRgDsL_mY',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC9RSS_YKYQPE0idnnxlnmjEsxnxkmeh06ded1kMsXE1ljmeVSVJyvYQLfkWAVIIXSs9fWAN_-R1m7RYsk08CTjqOsVjdNmhqdyiocXDvv5iKjber_CWY60H9UOApFEPLBFJI4Yvk8ikvHQKuC-X_CDYa6Z2fC5haO5G9DDAKoQQhpNIsVa_Z6C-cy7IkEvJVWQPfH4YK9iYtbK-WFIWIvv8FfwtLZkLlMRgDsL_mY',
    ],
    brandingRange: 'Box Lid Laser Etch, Tin Sleeve Foil, Wax-Sealed Note',
    packagingNote: 'Hand-packed in pinewood & kraft presentation crate',
    specs: {
      material: [
        { label: 'Tea Tin', value: '100g Organic Whole-Leaf Estate Tea' },
        { label: 'Honey Jar', value: '200g Raw Unfiltered Clover Honey' },
        { label: 'Cup', value: '220ml Hand-Thrown Stoneware Cup' },
        { label: 'Dipper', value: 'Turned Seasoned Beechwood' },
      ],
      dimensions: [
        { label: 'Box Size', value: '280 mm × 220 mm × 100 mm' },
        { label: 'Gross Weight', value: '1.25 kg' },
        { label: 'Lead Time', value: '14 days custom labelled' },
        { label: 'MOQ', value: '30 sets' },
      ],
      care: [
        { label: 'Dietary', value: '100% natural, preservative-free' },
        { label: 'Shelf Life', value: '18 months sealed tea & honey' },
        { label: 'Dispatch', value: 'Multi-city courier certified' },
        { label: 'ESG', value: 'Zero single-use plastic wrap' },
      ],
    },
  },
];

export const WEDDING_GIFT_PRODUCTS: CatalogueProduct[] = [
  {
    slug: 'floral-bloom-hamper',
    title: 'Floral Bloom Hamper',
    category: 'Wedding Gifts',
    categorySlug: 'wedding-gifts',
    image: '/images/products/wedding-gifts/floral-bloom-hamper.webp',
  },
  {
    slug: 'floral-rose-ceramic-storage-jar',
    title: 'Floral Rose Ceramic Storage Jar',
    category: 'Wedding Gifts',
    categorySlug: 'wedding-gifts',
    image: '/images/products/wedding-gifts/floral-rose-ceramic-storage-jar.webp',
  },
  {
    slug: 'regal-glow-three-wick-candle-bowl',
    title: 'Regal Glow Three-Wick Candle Bowl',
    category: 'Wedding Gifts',
    categorySlug: 'wedding-gifts',
    image: '/images/products/wedding-gifts/regal-glow-three-wick-candle-bowl.webp',
  },
  {
    slug: 'premium-brass-diya-gift-set',
    title: 'Premium Brass Diya Gift Set',
    category: 'Wedding Gifts',
    categorySlug: 'wedding-gifts',
    image: '/images/products/wedding-gifts/premium-brass-diya-gift-set.webp',
  },
];

export const ADDITIONAL_CATALOGUE_PRODUCTS: CatalogueProduct[] = [
  {
    slug: 'zipper-wallet',
    title: 'Zipper Wallet',
    category: 'Bags & Totes',
    categorySlug: 'bags-and-accessories',
    image: '/images/products/bags-and-accessories/zipper-wallet.webp',
  },
  {
    slug: 'topzip-crossbody-sling-bag',
    title: 'Top-Zip Crossbody Sling Bag',
    category: 'Bags & Totes',
    categorySlug: 'bags-and-accessories',
    image: '/images/products/bags-and-accessories/topzip-crossbody-sling-bag.webp',
  },
  {
    slug: 'canvas-tote-bag-for-women',
    title: 'Canvas Tote Bag for Women',
    category: 'Bags & Totes',
    categorySlug: 'bags-and-accessories',
    image: '/images/products/bags-and-accessories/canvas-tote-bag-for-women.webp',
  },
  {
    slug: 'star-trophy',
    title: 'Star Trophy',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    image: '/images/products/gifts-and-souvenirs-sets/star-trophy.webp',
  },
  {
    slug: 'tea-for-one-set-of-3',
    title: 'Tea for One Set (3 Pieces)',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    image: '/images/products/gifts-and-souvenirs-sets/tea-for-one-set-of-3.webp',
  },
  {
    slug: 'wonderful-crystal-trophy',
    title: 'Wonderful Crystal Trophy',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    image: '/images/products/gifts-and-souvenirs-sets/wonderful-crystal-trophy.webp',
  },
  {
    slug: 'best-employee-award-trophy',
    title: 'Best Employee Award Trophy',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    image: '/images/products/gifts-and-souvenirs-sets/best-employee-award-trophy.webp',
  },
  {
    slug: 'brown-croc-textured-leatherette-laptop-bag',
    title: 'Brown Croc-Textured Leatherette Laptop Bag',
    category: 'Bags & Totes',
    categorySlug: 'bags-and-accessories',
    image:
      '/images/products/bags-and-accessories/brown-croc-textured-leatherette-laptop-bag.webp',
  },
  {
    slug: 'gift-bag-medium-pack-of-10',
    title: 'Medium Gift Bags (Pack of 10)',
    category: 'Gifts and Souvenirs Sets',
    categorySlug: 'gifts-and-souvenirs-sets',
    image: '/images/products/gifts-and-souvenirs-sets/medium-gift-bags-pack-of-10.webp',
  },
  {
    slug: 'visiting-card-holder',
    title: 'Visiting Card Holder',
    category: 'Stationery & Folios',
    categorySlug: 'stationery-and-office',
    image: '/images/products/stationery-and-office/visiting-card-holder.webp',
  },
];

// Keep additions newest-first; prepend each new product batch here.
const NEW_PRODUCT_IMAGE_DETAILS = [
  ['blush-pink-glow-and-glam-gift-set', 'Blush Pink Glow & Glam Gift Set'],
  ['luxury-black-and-gold-floral-gift-hamper', 'Luxury Black and Gold Floral Gift Hamper'],
  ['luxury-home-spa-hamper', 'Luxury Home Spa Hamper'],
  ['lavender-luxury-spa-gift-hamper', 'Lavender Luxury Spa Gift Hamper'],
  ['all-in-one-inspiration-gift-collection', 'All-in-One Inspiration Gift Collection'],
  ['artisan-coffee-and-gourmet-hamper', 'Artisan Coffee & Gourmet Hamper'],
  ['artisan-indian-gourmet-hamper', 'Artisan Indian Gourmet Hamper'],
  ['blue-corporate-promotional-merchandise-collection', 'Blue Corporate Promotional Merchandise Collection'],
  ['blush-romance-gift-hamper', 'Blush Romance Gift Hamper'],
  ['botanical-bath-and-body-gift-hamper', 'Botanical Bath & Body Gift Hamper'],
  ['care-and-cozy-gift-hamper', 'Care & Cozy Gift Hamper'],
  ['complete-corporate-merchandise-collection', 'Complete Corporate Merchandise Collection'],
  ['cozy-ivory-gift-hamper', 'Cozy Ivory Gift Hamper'],
  ['curated-gourmet-gift-hamper', 'Curated Gourmet Gift Hamper'],
  ['customised-corporate-bags-collection', 'Customised Corporate Bags Collection'],
  ['customised-pastel-jute-tote-bags', 'Customised Pastel Jute Tote Bags'],
  ['executive-corporate-welcome-kit', 'Executive Corporate Welcome Kit'],
  ['floral-luxury-anniversary-hamper', 'Floral Luxury Anniversary Hamper'],
  ['floral-pearl-draped-luxury-hamper', 'Floral Pearl-Draped Luxury Hamper'],
  ['forest-green-3-in-1-corporate-gift-set', 'Forest Green 3-in-1 Corporate Gift Set'],
  ['gourmet-tea-and-treats-hamper', 'Gourmet Tea & Treats Hamper'],
  ['indian-festive-gift-hamper-collection', 'Indian Festive Gift Hamper Collection'],
  ['jute-bag-7-in-1-corporate-gift-set', 'Jute Bag 7-in-1 Corporate Gift Set'],
  ['little-princess-baby-gift-hamper', 'Little Princess Baby Gift Hamper'],
  ['luxury-gourmet-and-wedding-hamper-collection', 'Luxury Gourmet & Wedding Hamper Collection'],
  ['luxury-wedding-and-festive-gift-hampers', 'Luxury Wedding & Festive Gift Hampers'],
  ['oh-happy-duo-gift-hamper', 'Oh Happy Duo Gift Hamper'],
  ['parents-to-be-celebration-hamper', 'Parents-to-Be Celebration Hamper'],
  ['personalised-executive-corporate-gift-set', 'Personalised Executive Corporate Gift Set'],
  ['personalised-travel-and-corporate-event-gift-set', 'Personalised Travel & Corporate Event Gift Set'],
  ['personalised-wedding-couple-gift-hamper', 'Personalised Wedding Couple Gift Hamper'],
  ['premium-corporate-stationery-gift-set', 'Premium Corporate Stationery Gift Set'],
  ['premium-wedding-mithai-and-dry-fruit-return-gift-box', 'Premium Wedding Mithai & Dry Fruit Return Gift Box'],
  ['pretty-little-things-gift-hamper', 'Pretty Little Things Gift Hamper'],
  ['royal-celebration-and-gourmet-treats-hamper', 'Royal Celebration & Gourmet Treats Hamper'],
  ['royal-diwali-celebration-hamper', 'Royal Diwali Celebration Hamper'],
  ['royal-festive-gift-hamper', 'Royal Festive Gift Hamper'],
  ['royal-honey-and-gourmet-gift-hamper', 'Royal Honey & Gourmet Gift Hamper'],
  ['royal-karwa-chauth-gift-hamper', 'Royal Karwa Chauth Gift Hamper'],
  ['royal-lohri-celebration-hamper', 'Royal Lohri Celebration Hamper'],
  ['royal-lohri-potli-gift-collection', 'Royal Lohri Potli Gift Collection'],
  ['signature-gourmet-christmas-hamper', 'Signature Gourmet Christmas Hamper'],
  ['signature-luxury-corporate-gift-box', 'Signature Luxury Corporate Gift Box'],
  ['the-ever-after-couple-gift-hamper', 'The Ever After Couple Gift Hamper'],
  ['traditional-lohri-festive-hamper', 'Traditional Lohri Festive Hamper'],
  ['wedding-gift-set-for-two', 'Wedding Gift Set for Two'],
  ['welcome-little-one-baby-hamper', 'Welcome Little One Baby Hamper'],
  ['woven-festive-hamper', 'Woven Festive Hamper'],
  ['personalised-leather-wallet-perfume-chocolates-and-red-roses-gift-hamper', 'Personalised Leather Wallet, Perfume, Chocolates and Red Roses Gift Hamper'],
  ['luxury-gift-hamper', 'Luxury Gift Hamper'],
  ['employee-welcome-kit-additional-photo', 'Employee Welcome Kit (Additional Photo)'],
  ['backpacks', 'Backpacks'],
  ['birthday-celebration-box', 'Birthday Celebration Box'],
  ['camel-heritage-souvenir', 'Camel Heritage Souvenir'],
  ['canvas-tote-bags', 'Canvas Tote Bags'],
  ['chocolate-hampers', 'Chocolate Hampers'],
  ['conference-delegate-kit', 'Conference Delegate Kit'],
  ['conference-folders', 'Conference Folders'],
  ['corporate-merchandise-kit', 'Corporate Merchandise Kit'],
  ['custom-apparel-collection', 'Custom Apparel Collection'],
  ['desk-organisers', 'Desk Organisers'],
  ['diwali-celebration-hamper', 'Diwali Celebration Hamper'],
  ['diwali-brass-diya-hamper', 'Diwali Brass Diya Hamper'],
  ['dry-fruit-boxes', 'Dry Fruit Boxes'],
  ['eco-friendly-stationery-kit', 'Eco-Friendly Stationery Kit'],
  ['employee-welcome-kit', 'Employee Welcome Kit'],
  ['employee-appreciation-hamper', 'Employee Appreciation Hamper'],
  ['event-merchandise-kit', 'Event Merchandise Kit'],
  ['executive-essentials-kit', 'Executive Essentials Kit'],
  ['executive-luxury-set', 'Executive Luxury Set'],
  ['executive-gifting-set', 'Executive Gifting Set'],
  ['falcon-trophy', 'Falcon Trophy'],
  ['handcrafted-wooden-horse-figurine-heritage-souvenir-collection', 'Handcrafted Wooden Horse Figurine — Heritage Souvenir Collection'],
  ['hardcover-notebooks', 'Hardcover Notebooks'],
  ['heritage-khanjar-trophy', 'Heritage Khanjar Trophy'],
  ['jute-bags', 'Jute Bags'],
  ['karva-chauth-traditional-gift-set', 'Karva Chauth Traditional Gift Set'],
  ['leatherette-folders-and-wallets', 'Leatherette Folders and Wallets'],
  ['lohri-elephant-gift-hamper', 'Lohri Elephant Gift Hamper'],
  ['luxury-gift-box-for-her', 'Luxury Gift Box for Her'],
  ['new-joining-starter-pack', 'New Joining Starter Pack'],
  ['premium-chocolate-gift-collection', 'Premium Chocolate Gift Collection'],
  ['premium-dry-fruit-collection', 'Premium Dry Fruit Collection'],
  ['premium-stationery-gift-set', 'Premium Stationery Gift Set'],
  ['professional-desk-set', 'Professional Desk Set'],
  ['promotional-giveaway-kit', 'Promotional Giveaway Kit'],
  ['promotional-merchandise', 'Promotional Merchandise'],
  ['recognition-award-set', 'Recognition Award Set'],
  ['sailing-boat-souvenir', 'Sailing Boat Souvenir'],
  ['sanchi-stupa-heritage-miniature', 'Sanchi Stupa Heritage Miniature'],
  ['sling-bags', 'Sling Bags'],
  ['smart-tech-kit', 'Smart Tech Kit'],
  ['star-achievement-trophy', 'Star Achievement Trophy'],
  ['tea-and-coffee-gift-sets', 'Tea and Coffee Gift Sets'],
  ['tea-time-celebration-box', 'Tea-Time Celebration Box'],
  ['traditional-blessings-set', 'Traditional Blessings Set'],
  ['traditional-lohri-basket', 'Traditional Lohri Basket'],
  ['traditional-wedding-hamper', 'Traditional Wedding Hamper'],
  ['travel-companion-kit', 'Travel Companion Kit'],
  ['visiting-card-holders', 'Visiting Card Holders'],
  ['wedding-return-gift-box', 'Wedding Return Gift Box'],
  ['wellness-gift-hamper', 'Wellness Gift Hamper'],
  ['engagement-gift-boxes-and-baskets', 'Engagement Gift Boxes and Baskets'],
  ['gift-set-for-womens', 'Gift Set for Women'],
  ['gift-box', 'Gift Box'],
  ['laptop-bags', 'Laptop Bags'],
  ['vintage-miniature-train', 'Vintage Miniature Train'],
] as const;

type ExistingCatalogueCategorySlug =
  | 'bags-and-accessories'
  | 'custom-merchandise'
  | 'festive-traditional-gifts'
  | 'gifts-and-souvenirs-sets'
  | 'stationery-and-office'
  | 'wedding-gifts';

const NEW_PRODUCT_IMAGE_CATEGORIES: Record<
  (typeof NEW_PRODUCT_IMAGE_DETAILS)[number][0],
  ExistingCatalogueCategorySlug
> = {
  'blush-pink-glow-and-glam-gift-set': 'gifts-and-souvenirs-sets',
  'luxury-black-and-gold-floral-gift-hamper': 'gifts-and-souvenirs-sets',
  'luxury-home-spa-hamper': 'gifts-and-souvenirs-sets',
  'lavender-luxury-spa-gift-hamper': 'gifts-and-souvenirs-sets',
  'all-in-one-inspiration-gift-collection': 'gifts-and-souvenirs-sets',
  'artisan-coffee-and-gourmet-hamper': 'gifts-and-souvenirs-sets',
  'artisan-indian-gourmet-hamper': 'gifts-and-souvenirs-sets',
  'blue-corporate-promotional-merchandise-collection': 'custom-merchandise',
  'blush-romance-gift-hamper': 'gifts-and-souvenirs-sets',
  'botanical-bath-and-body-gift-hamper': 'gifts-and-souvenirs-sets',
  'care-and-cozy-gift-hamper': 'gifts-and-souvenirs-sets',
  'complete-corporate-merchandise-collection': 'custom-merchandise',
  'cozy-ivory-gift-hamper': 'gifts-and-souvenirs-sets',
  'curated-gourmet-gift-hamper': 'gifts-and-souvenirs-sets',
  'customised-corporate-bags-collection': 'bags-and-accessories',
  'customised-pastel-jute-tote-bags': 'bags-and-accessories',
  'executive-corporate-welcome-kit': 'gifts-and-souvenirs-sets',
  'floral-luxury-anniversary-hamper': 'wedding-gifts',
  'floral-pearl-draped-luxury-hamper': 'wedding-gifts',
  'forest-green-3-in-1-corporate-gift-set': 'gifts-and-souvenirs-sets',
  'gourmet-tea-and-treats-hamper': 'gifts-and-souvenirs-sets',
  'indian-festive-gift-hamper-collection': 'festive-traditional-gifts',
  'jute-bag-7-in-1-corporate-gift-set': 'gifts-and-souvenirs-sets',
  'little-princess-baby-gift-hamper': 'gifts-and-souvenirs-sets',
  'luxury-gourmet-and-wedding-hamper-collection': 'wedding-gifts',
  'luxury-wedding-and-festive-gift-hampers': 'wedding-gifts',
  'oh-happy-duo-gift-hamper': 'gifts-and-souvenirs-sets',
  'parents-to-be-celebration-hamper': 'gifts-and-souvenirs-sets',
  'personalised-executive-corporate-gift-set': 'gifts-and-souvenirs-sets',
  'personalised-travel-and-corporate-event-gift-set': 'custom-merchandise',
  'personalised-wedding-couple-gift-hamper': 'wedding-gifts',
  'premium-corporate-stationery-gift-set': 'stationery-and-office',
  'premium-wedding-mithai-and-dry-fruit-return-gift-box': 'wedding-gifts',
  'pretty-little-things-gift-hamper': 'gifts-and-souvenirs-sets',
  'royal-celebration-and-gourmet-treats-hamper': 'gifts-and-souvenirs-sets',
  'royal-diwali-celebration-hamper': 'festive-traditional-gifts',
  'royal-festive-gift-hamper': 'festive-traditional-gifts',
  'royal-honey-and-gourmet-gift-hamper': 'gifts-and-souvenirs-sets',
  'royal-karwa-chauth-gift-hamper': 'festive-traditional-gifts',
  'royal-lohri-celebration-hamper': 'festive-traditional-gifts',
  'royal-lohri-potli-gift-collection': 'festive-traditional-gifts',
  'signature-gourmet-christmas-hamper': 'festive-traditional-gifts',
  'signature-luxury-corporate-gift-box': 'gifts-and-souvenirs-sets',
  'the-ever-after-couple-gift-hamper': 'wedding-gifts',
  'traditional-lohri-festive-hamper': 'festive-traditional-gifts',
  'wedding-gift-set-for-two': 'wedding-gifts',
  'welcome-little-one-baby-hamper': 'gifts-and-souvenirs-sets',
  'woven-festive-hamper': 'festive-traditional-gifts',
  'personalised-leather-wallet-perfume-chocolates-and-red-roses-gift-hamper':
    'gifts-and-souvenirs-sets',
  'luxury-gift-hamper': 'gifts-and-souvenirs-sets',
  'employee-welcome-kit-additional-photo': 'gifts-and-souvenirs-sets',
  backpacks: 'bags-and-accessories',
  'birthday-celebration-box': 'gifts-and-souvenirs-sets',
  'camel-heritage-souvenir': 'gifts-and-souvenirs-sets',
  'canvas-tote-bags': 'bags-and-accessories',
  'chocolate-hampers': 'gifts-and-souvenirs-sets',
  'conference-delegate-kit': 'custom-merchandise',
  'conference-folders': 'stationery-and-office',
  'corporate-merchandise-kit': 'custom-merchandise',
  'custom-apparel-collection': 'custom-merchandise',
  'desk-organisers': 'stationery-and-office',
  'diwali-celebration-hamper': 'festive-traditional-gifts',
  'diwali-brass-diya-hamper': 'festive-traditional-gifts',
  'dry-fruit-boxes': 'gifts-and-souvenirs-sets',
  'eco-friendly-stationery-kit': 'stationery-and-office',
  'employee-welcome-kit': 'gifts-and-souvenirs-sets',
  'employee-appreciation-hamper': 'gifts-and-souvenirs-sets',
  'event-merchandise-kit': 'custom-merchandise',
  'executive-essentials-kit': 'gifts-and-souvenirs-sets',
  'executive-luxury-set': 'gifts-and-souvenirs-sets',
  'executive-gifting-set': 'gifts-and-souvenirs-sets',
  'falcon-trophy': 'gifts-and-souvenirs-sets',
  'handcrafted-wooden-horse-figurine-heritage-souvenir-collection':
    'gifts-and-souvenirs-sets',
  'hardcover-notebooks': 'stationery-and-office',
  'heritage-khanjar-trophy': 'gifts-and-souvenirs-sets',
  'jute-bags': 'bags-and-accessories',
  'karva-chauth-traditional-gift-set': 'festive-traditional-gifts',
  'leatherette-folders-and-wallets': 'stationery-and-office',
  'lohri-elephant-gift-hamper': 'festive-traditional-gifts',
  'luxury-gift-box-for-her': 'wedding-gifts',
  'new-joining-starter-pack': 'gifts-and-souvenirs-sets',
  'premium-chocolate-gift-collection': 'gifts-and-souvenirs-sets',
  'premium-dry-fruit-collection': 'gifts-and-souvenirs-sets',
  'premium-stationery-gift-set': 'stationery-and-office',
  'professional-desk-set': 'stationery-and-office',
  'promotional-giveaway-kit': 'custom-merchandise',
  'promotional-merchandise': 'custom-merchandise',
  'recognition-award-set': 'gifts-and-souvenirs-sets',
  'sailing-boat-souvenir': 'gifts-and-souvenirs-sets',
  'sanchi-stupa-heritage-miniature': 'gifts-and-souvenirs-sets',
  'sling-bags': 'bags-and-accessories',
  'smart-tech-kit': 'custom-merchandise',
  'star-achievement-trophy': 'gifts-and-souvenirs-sets',
  'tea-and-coffee-gift-sets': 'gifts-and-souvenirs-sets',
  'tea-time-celebration-box': 'gifts-and-souvenirs-sets',
  'traditional-blessings-set': 'festive-traditional-gifts',
  'traditional-lohri-basket': 'festive-traditional-gifts',
  'traditional-wedding-hamper': 'wedding-gifts',
  'travel-companion-kit': 'bags-and-accessories',
  'visiting-card-holders': 'stationery-and-office',
  'wedding-return-gift-box': 'wedding-gifts',
  'wellness-gift-hamper': 'gifts-and-souvenirs-sets',
  'engagement-gift-boxes-and-baskets': 'wedding-gifts',
  'gift-set-for-womens': 'wedding-gifts',
  'gift-box': 'gifts-and-souvenirs-sets',
  'laptop-bags': 'bags-and-accessories',
  'vintage-miniature-train': 'gifts-and-souvenirs-sets',
};

const EXISTING_CATEGORY_LABELS: Record<ExistingCatalogueCategorySlug, string> = {
  'bags-and-accessories': 'Bags & Totes',
  'custom-merchandise': 'Custom Merchandise',
  'festive-traditional-gifts': 'Festive & Traditional Gifts',
  'gifts-and-souvenirs-sets': 'Gifts and Souvenirs Sets',
  'stationery-and-office': 'Stationery & Folios',
  'wedding-gifts': 'Wedding Gifts',
};

export const NEW_PRODUCT_IMAGES: CatalogueProduct[] =
  NEW_PRODUCT_IMAGE_DETAILS.map(([slug, title]) => {
    const categorySlug = NEW_PRODUCT_IMAGE_CATEGORIES[slug];

    return {
      slug,
      title,
      category: EXISTING_CATEGORY_LABELS[categorySlug],
      categorySlug,
      image: `/images/products/${categorySlug}/${slug}.webp`,
    };
  });

export const CATALOGUE_PRODUCTS: CatalogueProduct[] = [
  ...NEW_PRODUCT_IMAGES,
  ...ADDITIONAL_CATALOGUE_PRODUCTS,
  ...WEDDING_GIFT_PRODUCTS,
  ...PRODUCTS,
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'fintech-horizon-plaques',
    category: 'Awards & Trophies',
    filterKeys: ['awards'],
    tag: 'Series-C Milestones',
    volume: '45 Units',
    title: 'Fintech Horizon Milestone Plaques',
    description:
      'Custom sculpted FSC walnut timber with hand-finished brushed champagne brass insets. Commemorating high-performance leadership teams with individual micro-etched names.',
    materials: ['FSC Walnut', 'Brushed Brass', 'Laser Etch'],
    pastelBg: 'bg-pastel-warm-cream/60',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCjDBElTzJNP5xtLJOA_BA1YJNa_O7Q3obD4i2BhpGxHkEkphwhbLiU7dhR6Nk-tOIL8QG73GxMej-bpWQ_lKN_2PJBlSt4CGSqO3fsxI5ER1V7HlwJB_HEO4RkeG6kQUY20BcyHs3wHOgPOz9IK4nNA95kpgKWCqWXUiOJcwI-Y8xtQqKrGMMazVDvEEA1j7jeDjoYNdazmrEIOLiee2EI7x9TgXlWJqod3ZtbeFw',
  },
  {
    id: 'nordic-retreat-kit',
    category: 'Custom Merchandise & Travel',
    filterKeys: ['apparel', 'conference'],
    tag: 'Executive Retreat',
    volume: '1,200 Sets',
    title: 'Nordic Retreat Sustainable Travel Kit',
    description:
      'Heavyweight 16oz organic canvas duffels paired with tone-on-tone embroidered technical caps and matte insulated beverage flasks in subtle Scandinavian earth tones.',
    materials: ['GOTS Cotton', 'Recycled Steel', 'Embroidery'],
    pastelBg: 'bg-pastel-powder-blue/50',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAlqh9mbz8Gb-60_e_ordMcWxSdUMfdt9trmtipmTTpeK_4iWbreFeqZd14v84gPmKd2QvnzOLxpji5NwH_14ppQJPLI0b8ImkuG2tftyos6zOp26BryjusLi0izGeAODIGN9GzCqaPc1xMvF46UaPardor6OjdhLlewBwTcfNT7ptrNpnHkxa4ORFd281Do45-Shab6zC6F-NGrVW2Ir-naYawXwf47XlTgkUviP2hbwmIhyg-239C',
  },
  {
    id: 'ceramic-coffee-ritual',
    category: 'Drinkware & Rituals',
    filterKeys: ['hampers', 'executive'],
    tag: 'Year-End Gifting',
    volume: '600 Sets',
    title: 'Artisan Ceramic & Coffee Ritual Set',
    description:
      'Custom matte stoneware mugs with discreet tactile base stamps, paired with micro-lot ethically roasted coffee beans and a carved ashwood presentation board.',
    materials: ['Studio Stoneware', 'Natural Ash', 'Custom Roasted'],
    pastelBg: 'bg-pastel-sage/50',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDcenGKZfkecXOtx1_vLOePLSd9Zr_Qu0OPxcn8YbWItnIM-WCPs_bZ2HXmLP7a6Wm78fEbEnixsStDynC1L26aU__8UrmJUQmA49-UhqHKB-gy0RBuURqpqU5dRUauxJydBixUCDCy2dRv68utzbPWlbnQpQCyBGBVsCdsDC0PCsf_ASDsCN4OmDy1NtjsizwQtaBeTnVCOA_9uJ8fPz9DWnkhyurIX-mSeLckwhFD_L2z7hmroElv',
  },
  {
    id: 'founder-board-folio',
    category: 'Stationery & Writing',
    filterKeys: ['executive'],
    tag: 'Board Recognition',
    volume: '120 Units',
    title: 'Founder & Board Appreciation Folio',
    description:
      'Hand-bound executive stationery portfolios in smooth vegan leather, featuring brass precision-milled mechanical pens and bespoke letterpress watermark note cards.',
    materials: ['Vegan Leather', 'Brass Hardware', 'Letterpress'],
    pastelBg: 'bg-pastel-lavender/50',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC65RaGQu-7YVV8plRMBQtLLTMhvkAAVY5BxiwYmAwkmtj1vIAoC0M_7XhFvD-VLjNjePT4RO_LmU_YKne7cw4Qo5x6WyAqxl2SHvK3jC5Dstxr1zYgiBf3ZyZWx5oe13IJrG9NK_aPftclndsp1lYE2NL6AilVl0r_pgayHCK63t1DvkmaGBzItbR7h0xuVHP4a-rmOtTlze2-A6oMctMJRqU7SbH74AiOO5RjDP_FedGtK9wYYYRz',
  },
  {
    id: 'biotech-annual-gala',
    category: 'Corporate Gifting & Unboxing',
    filterKeys: ['hampers', 'awards'],
    tag: 'Milestone Gala',
    volume: '400 Hampers',
    title: 'Biotech Annual Gala Keepsakes',
    description:
      'Satin black magnetic rigid hampers accented with hand-pressed botanical wax seals, bespoke dried flora botanicals, and personalized handwritten calligraphy appreciation cards.',
    materials: ['Wax Seals', 'Calligraphy', 'Botanicals'],
    pastelBg: 'bg-pastel-peach/50',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC8W7wmqwHsQV9pdNYKpJaSZkItMvNXxdm47W2AlKtQk6bsacJAS54utPwGE06obcuD1gpr1MnoPvJhOTe63Ov3GNPRcDBgqbS3zy-1tT7NVxJi-xVxtHJAaWZSzrbyMkh8HkwAK3VXFeFLgiLra6bIL_6XQvjYn3Hp-dnbw9kukhh1gA04MBQpkF7Onb11VWOyX0bjG_3Ql3rMmmITPOODSitaueelMbUbwlUYOVI',
  },
  {
    id: 'design-week-vip',
    category: 'Speaker & VIP Curation',
    filterKeys: ['conference', 'apparel'],
    tag: 'Design Summit',
    volume: '250 Suites',
    title: 'Design Week Speaker & VIP Kits',
    description:
      'A monochrome sensory unboxing experience featuring heavyweight brushed twill totes, custom typography notebooks, and matte black anodized aluminum tools.',
    materials: ['Heavy Twill', 'Anodized Metal', 'Silk Screen'],
    pastelBg: 'bg-pastel-butter-yellow/50',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCbeUr4XEB2fLc5J8L2iHMjtaEAJkcBg7yz2EMRBkXIarRLR1LecmU6etfR0Vu8hbvcoVJkPcKd2YBOAV9ZkFvGLf_9lWqw5QrI8oJjDvdBfKRjNcxOY5-pr7yi-em-ZFDx35aI5pv79Npug8dFJIsg16LyeGwpvDySXev3InDOKu4nhzhrgrjDqe7m4iV6E89F8vaESU89l6ApWOwLA4UE_NAqu7pCEAIRv4p1gZo',
  },
];

export const LOOKBOOK_SPREADS: LookbookSpread[] = [
  {
    id: 'cover',
    pageNumber: 'Cover · pp. 01–02',
    chapter: '2025 Edition',
    title: 'Memory Maker Complete Corporate Lookbook',
    subtitle: 'Curated Objects, Custom Merchandise & Tactile Keepsakes',
    description:
      'An editorial overview of 140+ bespoke corporate gifting essentials, material finishes, and plastic-free packaging suites engineered for modern enterprises.',
    highlights: [
      { label: 'Curated Pieces', value: '140+ Objects' },
      { label: 'Master Disciplines', value: '6 Categories' },
      { label: 'Minimum Order', value: 'From 15–50 Units' },
      { label: 'Lead Window', value: '7–21 Business Days' },
    ],
    featuredCategoryPath: '/products',
    featuredCategoryLabel: 'Browse Full Catalogue',
    primaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDN6Vmk2OUqvehpYJCGAy6GIxHy90uB-knJFbLukcpHYlBPkYVRAdJ9pSlbaciTAuzuYbaYwEqfeT9WE9Lp-0WBCIjzXQJ9U61Yb4MTC5eDDphccq4DHKVofawP4HElgA0ufsCAE2h57z0s7ygfdLrtYZqyvvhcU_GQCnJyoezUN5zvWDQNzzbW7VPuhn33JQ8BGU8nGJX3qi1zTHKGkYUzOe9K5il3jsnUD9_aMYaSCX8iYAI6hMN4',
    secondaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBUecwqCdXfFiTzV_VovoA2uE6JKKNU6Z182k9FbgHcunw5FaLc2cBb6jyAoIftq7hKMqhmqWQCZu7BflOYRjEcA87Sy0HY2PSn_y6GTH_6CWBS5p1EOnveV9dwtGwgmZv42V0_UhWaDvk5CxE_LXIF9OXio_6TD1S5g_zV5uGqwfBdSobvLImST35yeFPiZsrRvZKTiTcoBHFENsnQT4Bcs83glVWxupmOjr-rOjmnuko-Vt21g04u',
    accentBg: 'bg-pastel-warm-cream',
  },
  {
    id: 'onboarding-edit',
    pageNumber: 'Spread 02 · pp. 12–19',
    chapter: 'Executive Onboarding',
    title: 'The Executive Welcome & Onboarding Edit',
    subtitle: 'Cohesive Unboxing Suites for New Hires & Leadership',
    description:
      'Custom-matched rigid presentation boxes uniting insulated tumblers, vegan leatherette folios, organic canvas carry, and letterpress welcome cards.',
    highlights: [
      { label: 'Suite MOQ', value: '25 Custom Boxes' },
      { label: 'Finish', value: 'Foil & Blind Deboss' },
      { label: 'Packaging', value: 'Molded Sugarcane Pulp' },
      { label: 'Dispatch', value: 'Individual Residential' },
    ],
    featuredCategoryPath: '/souvenirs/gifts-and-souvenirs-sets',
    featuredCategoryLabel: 'Explore Welcome Sets',
    primaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAwlGnGamm5SvsYcz5u0DTgymibVNrnt4z0ValQq1PhnEBQGhzX3dZzPR3Am8FegbmSTAGjmh6jNJXeGjysf6FIlBpB_Jd8Jdinxu3RPaNt-KQNWbGLi1itgG52lLaymxBRYV7C4SSNJ6VbKDeh3vCNyRATBWtpixmh81no3XYlB1IzbP5ECfXuw4eJYkOS72u_KBFmhx03syYrY2J1IN3GpUH7r-kMT6f6FzzEtUk',
    secondaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDAJZ8kVykWh8HICliq-QTwSYvrruhSOo4JpCuVddbkEE9CCOK6DPuZHk9NawGcFs4MTnlGVZLIoMT4OhEOpcwkMiMKFjHUS3ccBemVVo3t0s_vXfsck7T3uYue6u6-U3IDepbkCyUflb05sJNBh9rXJTXlZYGgvCMwPJlCjwXHahiY2-U2KyesvRl11wV03OmXGA99VnzDyEWlEfc71zXkvdBR8SQHSGRJ4n5FFHiO_UK35i9nE-XZ',
    accentBg: 'bg-pastel-peach',
  },
  {
    id: 'drinkware-ceramics',
    pageNumber: 'Spread 03 · pp. 24–35',
    chapter: 'Gifts and Souvenirs Sets',
    title: 'Khurja Matte Stoneware & Copper-Insulated Vessels',
    subtitle: 'Wheel-Thrown Ceramics & True-Taste Travel Drinkware',
    description:
      'Dual-fired 1,240°C food-safe stoneware mugs in five mineral glazes alongside ceramic-lined vacuum travel tumblers calibrated for daily desk rituals.',
    highlights: [
      { label: 'Mineral Glazes', value: '5 Curated Shades' },
      { label: 'Imprint Window', value: '45 mm × 40 mm' },
      { label: 'Kiln Temp', value: '1,240°C Vitrified' },
      { label: 'MOQ', value: '50 Units' },
    ],
    featuredCategoryPath: '/souvenirs/gifts-and-souvenirs-sets',
    featuredCategoryLabel: 'Browse Gifts and Souvenirs Sets',
    primaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDMTYUrm1pC5ZJNRQIMQtsEf-xWARv3ZNjN4UgThDW-Lmx9folz84QA_IjSn6GYnLlOvG3fS7m4g-5Wnwjz2iHltHmBZOXLd8qmngfbRwxxLdcd2qNf7O3FoRDXpXgSSdEnpeEynWqr33crWhzbndyT5G_4njxs0mENDATinyBb6hzH0HM97VCJyDDC0J3LiBEDI-JQL_lXz_Di2pUxcv6lmIhASNdvPxaWnnfFohs',
    secondaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD4uTAqjbwgKfFweP7PE9Dvc5HBZcFor97Nk5A_CetyiBEX4ZHKV1_yGdqG0RJayt8U7wZIaukPbKh0xGysZZildlIKt0YcQl2kbhQLVXNTtaPGdCJUtPPAJnlJKfRK021AU5IeSrOm3xlfsPMHsRMErPmSVo_u3Bucq0DwJFB0DeQySiFuXTm7xp-4HoF32Us3CTXOccu7QI5fyL5ZfomVNBuxnnbCa3WcRn8Dn_I',
    accentBg: 'bg-pastel-butter-yellow',
  },
  {
    id: 'bags-textiles',
    pageNumber: 'Spread 04 · pp. 38–49',
    chapter: 'Bags & Organic Textiles',
    title: 'Bagru Handloom Totes & Waxed Canvas Travel Gear',
    subtitle: '380 GSM GOTS Organic Cotton & Natural Dye Collectives',
    description:
      'Woven and stitched by fair-wage women-led cooperatives, combining botanical color palettes with reinforced webbing and quiet embroidered marks.',
    highlights: [
      { label: 'Textile Weight', value: '380 GSM / 16oz' },
      { label: 'Certification', value: '100% GOTS Cotton' },
      { label: 'Dye Standard', value: 'Zero Synthetic Runoff' },
      { label: 'MOQ', value: '40–50 Units' },
    ],
    featuredCategoryPath: '/bags-and-accessories',
    featuredCategoryLabel: 'Explore Bags & Totes',
    primaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBu_DTuR-NoQScxJkdVSEFnlpuROrCOKROPO6ryxeS_jfclurIiw35hwB7fLtIQowYk_N1QVzCiWRKzEJBAOSh2SvQ39gktVWFCr2BmaHvQ7YHd_wp6ySRyDS_huTbJulA6b86blO7W4XqYcct_58FGu8j-shA_Bik8M33Omg1d-ZRkJeOINIfb9SwKo1SUAHLEHTT_q1msukyHcJfzi9Iezo7BgLpi0gD9xyXTJiI',
    secondaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBPSJVZ_C7IeQmyR8pqSxF_dgofIzPFqMScqUTnb0ugQTuUERSB35l6KLlTy9j1ojLoiKSZIAchKS6eia9yVZ1nA1XWqnyLuz1pl5UGiv9J14-tF5Vr4FnPYv8yUJRT4abbcnMMrcG_uJ94a2xbJohAbEXdfDPuLMZe2Z44Ia9x4c-QR0OEyZqtLGL0cSzBcpqfPtxd8sZwP2avQHjOiyvgW3wIaho8kcpNyEcXsXU',
    accentBg: 'bg-pastel-powder-blue',
  },
  {
    id: 'stationery-office',
    pageNumber: 'Spread 05 · pp. 52–63',
    chapter: 'Stationery & Desk',
    title: 'Refillable Folios, Brass Pens & Seed Paper Certificates',
    subtitle: 'Tactile Paper Goods & Weighted Writing Instruments',
    description:
      'Lay-flat Smyth-sewn journals, weighted lacquered brass rollerballs, and plantable wildflower cotton rag folios finished with deep blind debossing.',
    highlights: [
      { label: 'Paper Stock', value: '100–320 GSM Acid-Free' },
      { label: 'Imprint', value: 'Blind Deboss & Foil' },
      { label: 'Seed Paper', value: 'Wildflower Cotton Rag' },
      { label: 'MOQ', value: '25–100 Units' },
    ],
    featuredCategoryPath: '/stationery-and-office',
    featuredCategoryLabel: 'Browse Stationery',
    primaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCYUXV6GZ7Is3OWY3JBy60EBvlHR_T7oxD4m60meCgpjnnQ_jINU3JqOEs5N6ide6Jp70R-tn0IuUAFsspaYTxYm3SRRi9iEBsBf8NwAftzw5mq7AtrV1w2p38ZJhEEAoteWI5K2JXXLRDvrOgkajn0Pn9uorJUSC9SOJ4uXPW-Iu-DZsY08YXkiP4ZiSjS7gqBNYksizVKBxYdNlV2MRvmjPBNv5802FT7WsXzp48',
    secondaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDsHlsHkuZUL-CpXHc3sMOIn602znNt2S3VAhUFNbXLBfO6pC_4e_6rj92VM__MWWGTGWEgCOHcimrLCdEegqERAYoRnLD9zRRHeevaCeTiPcVbqCtbsIwp6dQt8sDzru9cuZCciWv7GeSzNE1YQVYSSrlAauNC-lFmdXQ4LXu8kVw6BOVvrrjSTdLnJtkR5uV4cCbgB2Rzu1kivvijsH5kMw6pkmOnAWQvrZxPuqc',
    accentBg: 'bg-pastel-sage',
  },
  {
    id: 'awards-souvenirs',
    pageNumber: 'Spread 06 · pp. 66–76',
    chapter: 'Gifts and Souvenirs Sets',
    title: 'Reclaimed Timber Monoliths & Solid Cast Brass Monuments',
    subtitle: 'Heirloom Trophies Replacing Disposable Acrylics',
    description:
      'Sculpted FSC walnut and salvaged timber trophies sealed with organic beeswax and inset with laser-inscribed brushed brass honor plates.',
    highlights: [
      { label: 'Timber', value: 'FSC Walnut & Teak' },
      { label: 'Hardware', value: 'Solid C360 Cast Brass' },
      { label: 'Personalisation', value: 'Variable Recipient Names' },
      { label: 'MOQ', value: '10–15 Units' },
    ],
    featuredCategoryPath: '/souvenirs/gifts-and-souvenirs-sets',
    featuredCategoryLabel: 'Explore Gifts and Souvenirs Sets',
    primaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtEjRJlM01Ohiev1HJs1iqE3TIBUjrWWEadLggawLRQVV1D_Ay4WIfXZv4BzPyHZnN5T6YsLXug83eYB0d2nv7_iEr5p6KwMRcHGn80S3oKImDYrlflymjFDsNEe_vWvCy0hTTcfsJ8w2DsqXGpqgRnv7iovPsiYkDTsaG_fV58JOYhOZaGiO1kFx66e8auf3JDry2-2SLkGYfTVkoNkum0kjDzZUevJSCLOYY_VY',
    secondaryImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD9HrCtGaglIAWIzyHF2xcsL8xEKGwGLLCF3oKnObbJ100YCNaI511VuUm5S-7n5no_0tU7Izy95uYAOENd2fJHEkABgeJlAxPeU706fYZlrTKt_9q_2BMjsVAir_K43jB_5UlYkDnapw0KAtYvX1fXj-VA99k6K_CNvUTY7a326KUhlHAGIdN5Ws3RhZKJDGYNnGWevYTF7q6Y_mEYck6r49bwLq_rUdOz4Ez-gjA',
    accentBg: 'bg-pastel-lavender',
  },
];

export const FAQS = [
  {
    icon: 'sliders',
    question: 'What are your minimum order quantities (MOQ)?',
    answer:
      'Most custom projects start at 25–50 units per design. Selected artisan ceramics and luxury leather suites start as low as 25 units, while delegate conference tote runs typically range from 200 to 5,000+ units.',
  },
  {
    icon: 'layers',
    question: 'Can we provide our own company products to kit together?',
    answer:
      'Yes. Our white-glove fulfillment hub accommodates client-supplied collateral, proprietary tech hardware, books, or hand-signed cards to be seamlessly integrated into your custom presentation boxes.',
  },
  {
    icon: 'zap',
    question: 'How fast can you deliver rush orders?',
    answer:
      'Our Express Tier delivers select bespoke-branded merchandise within 7–10 business days utilizing our pre-stocked artisan silhouettes. For complex custom moulds or dyes, standard production is 14–21 business days.',
  },
  {
    icon: 'box',
    question: 'Do you provide complimentary digital mockups?',
    answer:
      'Yes. Our in-house design team renders photorealistic 3D CAD mockups showing your exact Pantone colors, debossing depths, and laser markings within 24 hours of brief ingestion, free of charge.',
  },
  {
    icon: 'mail',
    question: 'Can you split-ship to individual employee addresses worldwide?',
    answer:
      'Absolutely. We manage multi-recipient residential drop-shipping across 110+ countries. You supply an address sheet via secure portal, and we handle personalized greeting notes, customs tariffs, and delivery tracking.',
  },
  {
    icon: 'shield-check',
    question: 'What ethical and sustainability standards do you follow?',
    answer:
      'All papers are FSC-certified, canvas totes are organic cotton or recycled rPET, and all packaging is plastic-free and recyclable. We partner directly with artisan guilds paying living wages.',
  },
];
