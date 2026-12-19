export type VehicleSize = 'hatch_sedan' | 'suv_bakkie';

export interface ChecklistGroup {
  label: string;
  items: string[];
}

export interface ServicePackage {
  id: string;
  name: string;
  shortName: string;
  category: 'one-off' | 'monthly';
  idealFor: string;
  summary: string;
  prices: Record<VehicleSize, number>;
  billingSuffix?: string;
  groups: ChecklistGroup[];
  notes?: string[];
  highlightedNote?: string;
}

export interface AddOnItem {
  id: string;
  name: string;
  description: string;
  price: number | null;
  priceLabel: string;
  unit?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: 'bmw-320d' | 'audi-a1' | 'toyota-yaris' | 'headlights';
  vehicleLabel: string;
  caption: string;
  aspectClass: string;
  fit: 'cover' | 'contain';
  objectPosition?: string;
  width: number;
  height: number;
}

export interface ProcessVideo {
  id: string;
  src: string;
  poster: string;
  title: string;
  subtitle: string;
  duration: string;
  category: 'process' | 'finished';
}

export interface ReviewItem {
  id: string;
  firstName: string;
  source: string;
  rating: number;
  quote: string;
  context?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND = {
  name: 'Street Spec Detailing',
  tagline: 'Where clean meets perfection.',
  valueProp:
    'Premium car care at your convenience. We come to you, delivering a showroom finish, every time.',
  logo: '/assets/aistudio/logo-background-removed_a8d02ebe.png',
  area: 'Alberton, Gauteng, South Africa',
  serviceAreaNote: 'Mobile service covering Alberton and surrounding Gauteng areas.',
  website: 'https://streetspecdetailing.co.za',
  websiteDisplay: 'streetspecdetailing.co.za',
  instagramHandle: '@Streetspec.sa',
  instagramUrl: 'https://instagram.com/Streetspec.sa',
  tiktokHandle: '@Street.spec.detailing.sa',
  tiktokUrl: 'https://tiktok.com/@Street.spec.detailing.sa',
  contacts: [
    {
      name: 'Faeez',
      displayPhone: '068 557 0635',
      tel: '+27685570635',
      whatsappNumber: '27685570635',
    },
    {
      name: 'Tianna',
      displayPhone: '072 203 0791',
      tel: '+27722030791',
      whatsappNumber: '27722030791',
    },
  ],
  ratingSummary: {
    rating: 5.0,
    count: 13,
    label: '5.0 stars · 13 Google reviews',
  },
} as const;

export const VEHICLE_SIZE_LABELS: Record<VehicleSize, string> = {
  hatch_sedan: 'Hatch/Sedan',
  suv_bakkie: 'SUV/Bakkie',
};

export const ONE_OFF_PACKAGES: ServicePackage[] = [
  {
    id: 'standard-wash-go',
    name: 'Standard Mobile Wash & Go',
    shortName: 'Wash & Go',
    category: 'one-off',
    idealFor: 'Regular upkeep and a fresh, clean look without needing a full detail.',
    summary: 'Snow foam exterior wash, hand-applied wax, plus interior vacuum and wipe-down.',
    prices: { hatch_sedan: 400, suv_bakkie: 500 },
    groups: [
      {
        label: 'Exterior',
        items: [
          'Pre-rinse & snow foam treatment',
          'Hand wash using microfibre wash mitts',
          'Wheel face & tyre clean',
          'Wheel arch rinse & door jamb clean',
          'Exhaust clean & polish',
          'Exterior glass clean & hand dry',
          'Tyre dressing & exterior trim refresh',
          'Hand-applied protective wax',
        ],
      },
      {
        label: 'Interior',
        items: [
          'Full interior brush & vacuum',
          'Seats, carpets & floor mats vacuumed',
          'Dashboard & centre console clean',
          'Door panels, pockets & cup holder clean',
          'Interior glass clean & pedals refresh',
        ],
      },
    ],
  },
  {
    id: 'full-mini-valet',
    name: 'Full Mini Valet',
    shortName: 'Full Mini Valet',
    category: 'one-off',
    idealFor: 'Vehicles needing a more thorough refresh inside and out, with extra attention to finer details.',
    summary: 'Detailed exterior with tar treatment and 3-month ceramic nanoguard hand polish, plus deeper cabin care.',
    prices: { hatch_sedan: 750, suv_bakkie: 850 },
    groups: [
      {
        label: 'Exterior',
        items: [
          'Pre-rinse & snow foam treatment',
          'Detailed hand wash & hand drying',
          'Wheel, tyre & rim deep clean',
          'Wheel arch & door jamb cleaning',
          'Tar & grime spot treatment',
          'Exterior trim cleaning & dressing',
          'Exterior glass & tyre dressing',
          'Hand polish with 3-month ceramic nanoguard',
        ],
      },
      {
        label: 'Interior',
        items: [
          'Full interior, carpet & floor mat deep vacuum',
          'Seat cleaning',
          'Dashboard & centre console deep clean',
          'Door panels, pockets & cup holders',
          'Interior trim & interior glass cleaning',
          'Boot vacuum & clean',
        ],
      },
    ],
  },
  {
    id: 'deep-interior-valet',
    name: 'Deep Interior Clean & Express Exterior Valet',
    shortName: 'Deep Interior Valet',
    category: 'one-off',
    idealFor: 'Built-up interior dirt, stains, odours, or everyday wear needing a proper cabin reset.',
    summary: 'Seat, headrest and carpet extraction, steam and leather conditioning, odour removal, and an express exterior wash.',
    prices: { hatch_sedan: 1500, suv_bakkie: 1600 },
    groups: [
      {
        label: 'Deep Interior Care',
        items: [
          'Full interior, carpet, floor mat & boot vacuum',
          'Seat, headrest & carpet extraction',
          'Dashboard grooves, edges & centre console deep clean',
          'Door panels, pockets, cup holders & interior trim',
          'High-touch area cleaning & crevice detailing',
          'Roof-line cleaning / spot treatment where required',
          'Leather conditioning & steam conditioning',
          'Interior glass cleaning & odour removal',
        ],
      },
      {
        label: 'Express Exterior Valet',
        items: [
          'Express exterior hand wash',
          'Exterior glass clean',
          'Hand-applied protective wax',
          'Tyre dressing & exterior trim refresh',
        ],
      },
    ],
  },
  {
    id: 'full-valet',
    name: 'Full Interior + Exterior Valet',
    shortName: 'Full Valet',
    category: 'one-off',
    idealFor: 'A complete vehicle refresh inside and out, thoroughly cleaned, refined, and finished.',
    summary: 'Full exterior & interior detail including standard machine polish, paint gloss enhancement, and spare wheel clean.',
    prices: { hatch_sedan: 2000, suv_bakkie: 2500 },
    groups: [
      {
        label: 'Exterior Detailing',
        items: [
          'Pre-rinse, snow foam & detailed hand wash',
          'Wheel, tyre & rim degreasing',
          'Wheel arch & door jamb cleaning',
          'Tar & grime removal',
          'Exterior trim cleaning & dressing',
          'Exterior glass cleaning & tyre dressing',
          'Standard machine polish & paint gloss enhancement',
        ],
      },
      {
        label: 'Interior Detailing',
        items: [
          'Full vacuum & deep carpet, mat & seat cleaning',
          'Dashboard, centre console, door panels & cup holders',
          'Interior trim & crevice detailing',
          'Boot clean, vacuum & interior glass',
          'Spare wheel removed, cleaned & dressed',
        ],
      },
    ],
  },
  {
    id: 'one-stage-correction',
    name: '1-Stage Paint Correction & Polish',
    shortName: '1-Stage Correction',
    category: 'one-off',
    idealFor: 'Paintwork showing light swirl marks, oxidation, dullness, or loss of gloss.',
    summary: 'Decontamination, clay bar where applicable, 1-stage machine polish, lens polish, and high-gloss paint protection.',
    prices: { hatch_sedan: 3000, suv_bakkie: 3500 },
    groups: [
      {
        label: 'Paint Preparation',
        items: [
          'Thorough exterior wash, wheel & rim degreasing',
          'Tar & grime removal',
          'Paint decontamination & clay bar where applicable',
          'Paint inspection & trim masking where required',
        ],
      },
      {
        label: 'Paint Enhancement & Protection',
        items: [
          '1-stage machine polish',
          'Light swirl & oxidation reduction',
          'Paint refinement & gloss enhancement',
          'Headlight & taillight polish',
          'Exterior plastic care, glass, tyre dressing & rim shine',
          'High-gloss paint protection & panel-by-panel inspection',
        ],
      },
    ],
    notes: [
      'Price may increase depending on vehicle condition, size, and level of correction required.',
      'Results vary depending on paint condition, defect depth, and previous paintwork.',
    ],
  },
  {
    id: 'full-machine-ceramic',
    name: 'Full Machine Polish & Ceramic',
    shortName: 'Polish & Ceramic',
    category: 'one-off',
    idealFor: 'Vehicles needing extensive paint transformation, enhanced gloss, and long-lasting ceramic protection.',
    summary: 'Full decontamination, multi-stage machine correction, headlight & taillight restoration, and ceramic coating.',
    prices: { hatch_sedan: 8000, suv_bakkie: 9000 },
    groups: [
      {
        label: 'Full Preparation & Restoration',
        items: [
          'Thorough wash, snow foam, wheel deep clean & rim degreasing',
          'Tar removal, full paint decontamination & clay bar',
          'Paint inspection & trim masking',
          'Headlight & taillight polishing / restoration',
          'Exterior plastic, wheel, tyre & glass refinement',
        ],
      },
      {
        label: 'Multi-Stage Correction & Ceramic',
        items: [
          'Multi-stage machine polishing',
          'Swirl, oxidation & paint defect refinement',
          'Gloss enhancement & panel-by-panel inspection',
          'Surface preparation & panel wipe-down',
          'Ceramic coating application, curing & final inspection',
        ],
      },
    ],
    highlightedNote:
      'Ceramic coating durability depends on the coating selected, vehicle usage, environmental conditions and maintenance.',
  },
];

export const MONTHLY_PLANS: ServicePackage[] = [
  {
    id: 'plan-maintenance-wash',
    name: 'Maintenance Wash',
    shortName: 'Maintenance Wash',
    category: 'monthly',
    billingSuffix: '/ month',
    idealFor: 'Keeping your vehicle consistently clean between larger details.',
    summary: 'Scheduled mobile wash, hand-applied wax, and full interior vacuum & wipe-down.',
    prices: { hatch_sedan: 550, suv_bakkie: 650 },
    groups: [
      {
        label: 'Exterior',
        items: [
          'Pre-rinse, snow foam & microfibre hand wash',
          'Wheel face, tyre clean & wheel arch rinse',
          'Exterior glass, hand dry & tyre dressing',
          'Exterior trim wipe & hand-applied protective wax',
        ],
      },
      {
        label: 'Interior',
        items: [
          'Interior brush, seats, carpet & floor mat vacuum',
          'Dashboard wipe & centre console clean',
          'Door panel cleaning & interior glass',
        ],
      },
    ],
  },
  {
    id: 'plan-executive-care',
    name: 'Executive Care',
    shortName: 'Executive Care',
    category: 'monthly',
    billingSuffix: '/ month',
    idealFor: 'Drivers who want their vehicle looking polished and well-maintained all month.',
    summary: 'Everything in Maintenance Wash plus hand polish, rim & exhaust detail, and boot vacuum.',
    prices: { hatch_sedan: 850, suv_bakkie: 950 },
    groups: [
      {
        label: 'Exterior (plus Maintenance Wash)',
        items: [
          'Detailed wheel, tyre, rim & arch cleaning',
          'Door jamb cleaning & exhaust clean & polish',
          'Hand polish & paint gloss enhancement',
          'Exterior trim cleaning & tyre dressing',
        ],
      },
      {
        label: 'Interior',
        items: [
          'Full vacuum, seats refresh & boot vacuum',
          'Dashboard & centre console deep clean',
          'Door panels, pockets, cup holders & interior glass',
        ],
      },
    ],
  },
  {
    id: 'plan-premium-detail',
    name: 'Premium Detail',
    shortName: 'Premium Detail',
    category: 'monthly',
    billingSuffix: '/ month',
    idealFor: 'Consistent upkeep without waiting for the vehicle to become heavily soiled.',
    summary: 'Deep rim & arch detail, tar treatment, spare wheel clean, and 3-month ceramic protection at the maintenance interval.',
    prices: { hatch_sedan: 1250, suv_bakkie: 1500 },
    groups: [
      {
        label: 'Exterior & Finish',
        items: [
          'Pre-rinse, snow foam, hand wash & tar spot treatment',
          'Wheel, rim degreasing, arch & door jamb cleaning',
          'Exhaust polish, plastic care & paint gloss enhancement',
          '3-month ceramic protection at the maintenance interval',
          'Tyre shine, wheel shine & final quality check',
        ],
      },
      {
        label: 'Interior',
        items: [
          'Full vacuum, boot clean & dashboard grooves',
          'Centre console deep clean, cup holders & trim care',
          'Spare wheel removed, cleaned & dressed',
          'Interior glass & Street Spec air freshener',
        ],
      },
    ],
  },
];

export const ADD_ONS: AddOnItem[] = [
  {
    id: 'clay-bar',
    name: 'Clay Bar Treatment',
    description: 'Paint decontamination to lift bonded fallout and leave paintwork smoother and cleaner.',
    price: 350,
    priceLabel: 'R350',
  },
  {
    id: 'hand-polish',
    name: 'Hand Polish',
    description: 'Hand-applied polish to boost gloss and refresh overall paintwork appearance.',
    price: 500,
    priceLabel: 'R500',
  },
  {
    id: 'engine-bay',
    name: 'Engine Bay Deep Clean & Dressing',
    description: 'Careful degreasing of accessible engine-bay plastics, hoses, and painted surfaces, finished with a clean, non-greasy dressing.',
    price: 350,
    priceLabel: 'R350',
  },
  {
    id: 'headlight-restoration',
    name: 'Headlight Restoration',
    description: 'Restores clarity to faded, cloudy, or oxidised lenses for a cleaner, brighter finish.',
    price: 500,
    priceLabel: 'R500 / pair',
    unit: 'pair',
  },
  {
    id: 'machine-polish',
    name: 'Machine Polish',
    description: 'Refines paint, reduces light swirl marks, and sharpens overall gloss depth.',
    price: 1000,
    priceLabel: 'R1000',
  },
  {
    id: 'pet-hair',
    name: 'Pet Hair / Excessive Hair Removal',
    description: 'Deep mechanical extraction from carpets and upholstery. Quoted after inspecting photos.',
    price: null,
    priceLabel: 'Quote after assessment',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  // Column 1 (Audi A1 lead + BMW + Yaris + Headlights)
  {
    id: 'audi-1',
    src: '/assets/aistudio/detailed-audi-a1-1_466b1ec4.jpg',
    alt: 'Detailed grey Audi A1 front three-quarter view with Street Spec Detailing number plate and crisp palm reflections on the bonnet',
    category: 'audi-a1',
    vehicleLabel: 'Audi A1',
    caption: 'Audi A1 — Exterior detail & gloss finish, front three-quarter',
    aspectClass: 'aspect-[3/4]',
    fit: 'cover',
    objectPosition: 'center 62%',
    width: 1290,
    height: 1712,
  },
  {
    id: 'bmw-4',
    src: '/assets/aistudio/detailed-320d-4_108718da.jpg',
    alt: 'Clean BMW 320d M Sport interior showing striped vacuumed floor mat, leather seat bolster, and crisp dashboard',
    category: 'bmw-320d',
    vehicleLabel: 'BMW 320d',
    caption: 'BMW 320d — Interior vacuum, mat striping & leather care',
    aspectClass: 'aspect-[1080/1185]',
    fit: 'cover',
    objectPosition: 'center center',
    width: 1080,
    height: 1185,
  },
  {
    id: 'yaris-4',
    src: '/assets/aistudio/detailed-yaris-4_820a387d.jpg',
    alt: 'White Toyota Yaris rear quarter showing clean multi-spoke alloy wheel and glossy paintwork',
    category: 'toyota-yaris',
    vehicleLabel: 'Toyota Yaris',
    caption: 'Toyota Yaris — Tail light & 17-inch multi-spoke wheel finish',
    aspectClass: 'aspect-[3/4]',
    fit: 'cover',
    objectPosition: 'center center',
    width: 3072,
    height: 4096,
  },
  {
    id: 'headlight-1',
    src: '/assets/aistudio/headlight-restoration-1_cfe8b0b3.jpg',
    alt: 'Before and after comparison of oxidised cloudy headlight lens restored to clear transparency',
    category: 'headlights',
    vehicleLabel: 'Headlight Restoration',
    caption: 'Headlight Restoration — Oxidised vs restored clarity (pair R500)',
    aspectClass: 'aspect-square',
    fit: 'contain',
    width: 576,
    height: 576,
  },
  // Column 2 (BMW 320d lead + Audi wheel + Yaris front + BMW front)
  {
    id: 'bmw-3',
    src: '/assets/aistudio/detailed-320d-3_8523abfe.jpg',
    alt: 'Detailed white BMW 320d rear three-quarter angle on brick driveway showing clean tail lights and glossy exhaust trim',
    category: 'bmw-320d',
    vehicleLabel: 'BMW 320d',
    caption: 'BMW 320d — Rear quarter, wheel & exhaust refinement',
    aspectClass: 'aspect-[1080/1184]',
    fit: 'cover',
    objectPosition: 'center center',
    width: 1080,
    height: 1184,
  },
  {
    id: 'audi-2',
    src: '/assets/aistudio/detailed-audi-a1-2_6d759e4a.jpg',
    alt: 'Detailed grey Audi A1 rear quarter showing crisp alloy wheel, red brake caliper, and dressed Goodyear tyre',
    category: 'audi-a1',
    vehicleLabel: 'Audi A1',
    caption: 'Audi A1 — Wheel, caliper & rear quarter gloss detail',
    aspectClass: 'aspect-[3/4]',
    fit: 'cover',
    objectPosition: 'center center',
    width: 3086,
    height: 4096,
  },
  {
    id: 'yaris-1',
    src: '/assets/aistudio/detailed-yaris-1_8237f016.jpg',
    alt: 'White Toyota Yaris front view on driveway displaying the Street Spec Detailing number plate',
    category: 'toyota-yaris',
    vehicleLabel: 'Toyota Yaris',
    caption: 'Toyota Yaris — Front detail with Street Spec plate',
    aspectClass: 'aspect-[3/4]',
    fit: 'cover',
    objectPosition: 'center center',
    width: 3072,
    height: 4096,
  },
  {
    id: 'bmw-1',
    src: '/assets/aistudio/detailed-320d-1_8136e3ef.jpg',
    alt: 'Close-up of clean white BMW 320d front headlight, lower intake trim, and glossy paintwork',
    category: 'bmw-320d',
    vehicleLabel: 'BMW 320d',
    caption: 'BMW 320d — Front lens clarity & lower trim detail',
    aspectClass: 'aspect-[1080/1185]',
    fit: 'cover',
    objectPosition: 'center center',
    width: 1080,
    height: 1185,
  },
  // Column 3 (Toyota Yaris lead + BMW taillight + Headlight 2 + Yaris side)
  {
    id: 'yaris-3',
    src: '/assets/aistudio/detailed-yaris-3_22883215.jpg',
    alt: 'Detailed white Toyota Yaris rear view with Street Spec Detailing plate and sky reflected in clean rear glass',
    category: 'toyota-yaris',
    vehicleLabel: 'Toyota Yaris',
    caption: 'Toyota Yaris — Rear glass, badge & plate presentation',
    aspectClass: 'aspect-[3/4]',
    fit: 'cover',
    objectPosition: 'center center',
    width: 3072,
    height: 4096,
  },
  {
    id: 'bmw-2',
    src: '/assets/aistudio/detailed-320d-2_8c61f98c.jpg',
    alt: 'White BMW 320d rear bumper and taillight lens detail with clean reflections on brick driveway',
    category: 'bmw-320d',
    vehicleLabel: 'BMW 320d',
    caption: 'BMW 320d — Rear bumper & taillight finish',
    aspectClass: 'aspect-[1080/1184]',
    fit: 'cover',
    objectPosition: 'center center',
    width: 1080,
    height: 1184,
  },
  {
    id: 'headlight-2',
    src: '/assets/aistudio/headlight-restoration-2_2c30fdee.jpg',
    alt: 'Before and after vertical comparison of yellowed headlight lens restored to sharp crystal finish',
    category: 'headlights',
    vehicleLabel: 'Headlight Restoration',
    caption: 'Headlight Restoration — Full yellowing removal & polish',
    aspectClass: 'aspect-[2/3]',
    fit: 'contain',
    width: 600,
    height: 900,
  },
  {
    id: 'yaris-2',
    src: '/assets/aistudio/detailed-yaris-2_429413ab.jpg',
    alt: 'White Toyota Yaris side profile showing clean black handles, tinted windows, and multi-spoke rear wheel',
    category: 'toyota-yaris',
    vehicleLabel: 'Toyota Yaris',
    caption: 'Toyota Yaris — Side profile, glass & wheel arch finish',
    aspectClass: 'aspect-[3/4]',
    fit: 'cover',
    objectPosition: 'center center',
    width: 3072,
    height: 4096,
  },
];

export const PROCESS_VIDEOS: ProcessVideo[] = [
  {
    id: 'vid-audi',
    src: '/assets/aistudio/detailed-audi-a1-vid_8d5c26ac.mp4',
    poster: '/assets/aistudio/detailed-audi-a1-1_466b1ec4.jpg',
    title: 'Audi A1 Walkaround',
    subtitle: 'Exterior gloss, wheels & interior cabin reveal',
    duration: '0:18',
    category: 'finished',
  },
  {
    id: 'vid-gti-foam',
    src: '/assets/aistudio/detail-in-progress-1_6698e3d6.mp4',
    poster: '/assets/aistudio/detail-product-used_c43d01ad.jpg',
    title: 'Golf GTI Pre-Wash Treatment',
    subtitle: 'Pump-sprayer snow foam & glass soak under carport',
    duration: '0:13',
    category: 'process',
  },
  {
    id: 'vid-gti-mitt',
    src: '/assets/aistudio/detail-in-progress-2_a6d6bf67.mp4',
    poster: '/assets/aistudio/detailed-320d-2_8c61f98c.jpg',
    title: 'Taillight & Glass Contact Wash',
    subtitle: 'Gentle microfibre mitt pass around badge & lenses',
    duration: '0:02',
    category: 'process',
  },
  {
    id: 'vid-yaris-front',
    src: '/assets/aistudio/detailed-yaris-vid-2_c62dce82.mp4',
    poster: '/assets/aistudio/detailed-yaris-1_8237f016.jpg',
    title: 'Toyota Yaris Front Pass',
    subtitle: 'Street Spec plate to headlight & alloy finish',
    duration: '0:04',
    category: 'finished',
  },
  {
    id: 'vid-yaris-rear',
    src: '/assets/aistudio/detailed-yaris-vid-1_7946350b.mp4',
    poster: '/assets/aistudio/detailed-yaris-3_22883215.jpg',
    title: 'Toyota Yaris Rear Pan',
    subtitle: 'Badge detail, glass clarity & rear quarter gloss',
    duration: '0:08',
    category: 'finished',
  },
];

export const HERO_PROCESS_CLIP = {
  src: '/assets/aistudio/detail-in-progress-3_8e0533bf.mp4',
  poster: '/assets/aistudio/detail-product-used_c43d01ad.jpg',
  caption: 'On-site wheel barrel & calliper foam agitation',
};

export const SERVICE_REFERENCE_SHOTS = [
  {
    id: 'ref-paint',
    src: '/assets/aistudio/paint-correction_55a508ba.jpg',
    alt: 'Reference illustration of swirl mark contrast before and after paint correction on a black bonnet',
    label: 'Paint Correction',
    note: 'Swirl removal reference',
  },
  {
    id: 'ref-polish',
    src: '/assets/aistudio/machine-polishing_b2510393.jpg',
    alt: 'Reference illustration of dual-action machine polisher refining glossy red paintwork',
    label: 'Machine Polishing',
    note: '1-stage & multi-stage',
  },
  {
    id: 'ref-ceramic',
    src: '/assets/aistudio/ceramic-protection-1_7effd3a1.jpg',
    alt: 'Reference illustration of ceramic coating applicator gliding across dark paintwork',
    label: 'Ceramic Coating',
    note: 'Hydrophobic finish reference',
  },
];

export const PRODUCT_KIT_PHOTO = {
  src: '/assets/aistudio/detail-product-used_c43d01ad.jpg',
  alt: 'DetailEase All Purpose Cleaner bottle next to a teal pump foamer and blue wash bucket in front of an alloy wheel',
  caption: 'DetailEase All Purpose Cleaner, pump foamer & wash kit on-site.',
};

// Extracted from supplied Google review screenshots (first names only; screenshots not embedded)
export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-yastheel',
    firstName: 'Yastheel',
    source: 'Google review',
    rating: 5,
    context: '1997 Honda',
    quote:
      'Excellent service, made my 1997 Honda look like it came out from factory. Would definitely recommend — quality service with quality products.',
  },
  {
    id: 'rev-mohammed',
    firstName: 'Mohammed',
    source: 'Google review',
    rating: 5,
    quote:
      'Top quality work and products. Convenience — they came to me and provided an honest dedicated service and my car was stunning.',
  },
  {
    id: 'rev-kayla',
    firstName: 'Kayla',
    source: 'Google review',
    rating: 5,
    quote:
      'Street Spec Detailing did an outstanding job. My car looks brand new inside and out, absolutely spotless. Professional service and amazing attention to detail.',
  },
  {
    id: 'rev-zaynain',
    firstName: 'Zaynain',
    source: 'Google review',
    rating: 5,
    context: 'Alberton',
    quote:
      'My car came out looking brand new inside and out. Attention to detail is insane — wheels, windows, even the small corners. Super friendly staff and quick service.',
  },
  {
    id: 'rev-bradley',
    firstName: 'Bradley',
    source: 'Google review',
    rating: 5,
    context: 'BMW 320d',
    quote: 'Great work and attention to detail. Car came out stunning.',
  },
  {
    id: 'rev-michelle',
    firstName: 'Michelle',
    source: 'Google review',
    rating: 5,
    quote:
      'Awesome work by the Street Spec team. Honestly, looks like I have a brand new car — love it so much.',
  },
];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Select your service',
    detail: 'Pick a one-off package or monthly maintenance plan and any add-ons below.',
  },
  {
    step: '02',
    title: 'Share vehicle photos',
    detail: 'Photos help us inspect paint, interior condition, or pet hair before quoting.',
  },
  {
    step: '03',
    title: 'WhatsApp confirmation',
    detail: 'We review your request, confirm availability, and send final pricing.',
  },
  {
    step: '04',
    title: '50% deposit locks it in',
    detail: 'Pay the deposit via the banking details sent and share proof of payment.',
  },
  {
    step: '05',
    title: 'Remaining 50% on finish',
    detail: 'We come to your driveway and complete the final inspection with you.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-callout',
    question: 'Do you charge a call-out fee?',
    answer:
      'Travel between 0 and 10 km from our base is free. Beyond 10 km, we charge R70 per additional 10 km (or part thereof) to cover fuel and travel time.',
  },
  {
    id: 'faq-utilities',
    question: 'What do I need to provide at my address?',
    answer:
      'Please ensure we have access to water and electricity at the service location. Shaded parking or a carport helps when applying polishes or coatings, though standard washes work outdoors too. Please also remove personal or valuable belongings before we start.',
  },
  {
    id: 'faq-deposit',
    question: 'How does booking confirmation and payment work?',
    answer:
      'After you submit your request and vehicle photos, we confirm availability via WhatsApp or email. A 50% deposit (with proof of payment) secures your appointment. The remaining 50% is payable on completion. Appointments are only approved once the deposit is received.',
  },
  {
    id: 'faq-condition',
    question: 'Can my price change on the day?',
    answer:
      'Listed prices are standard base rates based on vehicle size and average condition. Heavily soiled vehicles, excessive pet hair, severe staining, or specialised paint correction may require an additional charge, which we always discuss with you before starting.',
  },
  {
    id: 'faq-ceramic',
    question: 'How long does the ceramic coating last?',
    answer:
      'Ceramic coating durability depends on the coating selected, vehicle usage, environmental conditions and maintenance.',
  },
  {
    id: 'faq-monthly',
    question: 'How do monthly maintenance plans work?',
    answer:
      'Your first month is payable upfront, with subsequent billing on the agreed monthly date. Plans require 30 days’ notice for cancellation, and pricing may adjust if extra services are requested during the month.',
  },
  {
    id: 'faq-weather',
    question: 'What happens if it rains on my booking day?',
    answer:
      'Weather-related rescheduling is communicated directly by Street Spec so we can move your slot to the next suitable window.',
  },
  {
    id: 'faq-damage',
    question: 'What if my vehicle has delicate surfaces or existing damage?',
    answer:
      'Let us know about any known damage, resprayed panels, delicate trim, or special requirements before work begins so we can adjust our process safely.',
  },
];
