export type ServiceCategoryId =
  | 'all'
  | 'deep-cleaning'
  | 'kitchen'
  | 'bathroom'
  | 'sofa'
  | 'gardening'
  | 'water-tank';

export type AppPage = 'home' | 'about' | 'services' | 'gallery' | 'contact';

export const SSV_BUSINESS = {
  name: 'SSV Home Cleaning Services',
  shortName: 'SSV Home Cleaning',
  city: 'Hyderabad, Telangana',
  phoneDisplay: '+91 77299 46387',
  phoneHref: 'tel:+917729946387',
  whatsappHref: 'https://wa.me/917729946387',
  hours: 'Open 7 days, 8 AM – 8 PM',
  tagline: "Hyderabad's Home Cleaning Specialists",
};

export const HYDERABAD_AREAS = [
  'Gachibowli',
  'Hitech City',
  'Madhapur',
  'Kondapur',
  'Miyapur',
  'Kukatpally',
  'Jubilee Hills',
  'Banjara Hills',
  'Secunderabad',
  'Uppal',
  'LB Nagar',
  'Manikonda',
  'Nallagandla',
  'Attapur',
];

export const SSV_VALUES = [
  {
    title: 'Trust',
    desc: 'Verified staff you can feel comfortable letting into your home.',
  },
  {
    title: 'Sustainability',
    desc: 'Eco-friendly products that are safe for your family and pets.',
  },
  {
    title: 'Transparency',
    desc: 'Clear pricing communicated before any work begins — no surprises.',
  },
  {
    title: 'Punctuality',
    desc: 'We show up on schedule, respecting your time across Hyderabad.',
  },
];

export const SSV_EQUIPMENT = [
  {
    title: 'HEPA Vacuum Systems',
    desc: 'For deep dust and allergen removal from carpets, mattresses, and upholstery.',
  },
  {
    title: 'Steam Cleaning Equipment',
    desc: 'High-temperature, chemical-free sanitization for kitchens and bathrooms.',
  },
  {
    title: 'Eco-Certified Cleaning Agents',
    desc: 'Biodegradable, non-toxic solutions safe for children, pets, and daily use.',
  },
  {
    title: 'Microfiber Tools',
    desc: 'Color-coded, scratch-free cleaning for delicate glass, chrome, and stone.',
  },
];

export const SSV_TESTIMONIALS = [
  {
    initial: 'A',
    name: 'Anitha R.',
    area: 'Gachibowli',
    quote:
      'The team was punctual and thorough with our kitchen deep clean. Booking over WhatsApp was simple.',
  },
  {
    initial: 'V',
    name: 'Venkat K.',
    area: 'Kondapur',
    quote:
      'Booked a move-in cleaning for our new flat in Kondapur. The place was spotless before we moved our furniture in.',
  },
  {
    initial: 'S',
    name: 'Sunitha M.',
    area: 'Madhapur',
    quote:
      'Good water tank cleaning service, arrived on the day we called. Would book again.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    category: 'Living Room',
    title: 'Full Home Deep Cleaning — Gachibowli',
    subtitle: 'Floor scrubbing, HEPA sofa extraction & sunlit glass polish',
    image: '/images/deep-cleaning.jpg',
  },
  {
    id: 'gal-2',
    category: 'Kitchen',
    title: 'Modular Kitchen Degreasing — Kondapur',
    subtitle: 'Chimney filter, stainless hood & marble countertop restoration',
    image: '/images/kitchen-cleaning.jpg',
  },
  {
    id: 'gal-3',
    category: 'Bathroom',
    title: 'Spa Bathroom Descaling — Jubilee Hills',
    subtitle: 'Hard-water glass stain removal & chrome fixture shine',
    image: '/images/bathroom-cleaning.jpg',
  },
  {
    id: 'gal-4',
    category: 'Living Room',
    title: 'Sofa & Upholstery Shampoo — Madhapur',
    subtitle: 'Hot-water injection extraction & allergen removal',
    image: '/images/sofa-cleaning.jpg',
  },
  {
    id: 'gal-5',
    category: 'Garden',
    title: 'Villa Lawn & Patio Care — Banjara Hills',
    subtitle: 'Hedge shaping, lawn mowing & stone pathway pressure wash',
    image: '/images/gardening.jpg',
  },
];

export interface ServiceVariant {
  id: string;
  label: string;
  price: number;
  duration: string;
}

export interface CleaningService {
  id: string;
  category: Exclude<ServiceCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  badge: string;
  rating: number;
  reviews: number;
  basePrice: number;
  originalPrice: number;
  image: string;
  gallery: string[];
  accentColor: string;
  gradient: string;
  shortDesc: string;
  description: string;
  includes: string[];
  unitLabel: string;
  variants: ServiceVariant[];
  isPopular?: boolean;
}

export interface HeroBannerSlide {
  id: string;
  serviceId: string;
  badge: string;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  subcopy: string;
  ctaLabel: string;
  promoTag: string;
  image: string;
  accentHex: string;
  badgeBg: string;
}

export const SERVICE_CATEGORIES: {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  thumb: string;
}[] = [
  {
    id: 'all',
    label: 'All Services',
    shortLabel: 'All',
    thumb: '/images/deep-cleaning.jpg',
  },
  {
    id: 'deep-cleaning',
    label: 'Deep Cleaning',
    shortLabel: 'Deep Clean',
    thumb: '/images/deep-cleaning.jpg',
  },
  {
    id: 'kitchen',
    label: 'Kitchen Cleaning',
    shortLabel: 'Kitchen',
    thumb: '/images/kitchen-cleaning.jpg',
  },
  {
    id: 'bathroom',
    label: 'Bathroom Cleaning',
    shortLabel: 'Bathroom',
    thumb: '/images/bathroom-cleaning.jpg',
  },
  {
    id: 'sofa',
    label: 'Sofa Cleaning',
    shortLabel: 'Sofa Care',
    thumb: '/images/sofa-cleaning.jpg',
  },
  {
    id: 'gardening',
    label: 'Home Gardening',
    shortLabel: 'Gardening',
    thumb: '/images/gardening.jpg',
  },
  {
    id: 'water-tank',
    label: 'Water Tank',
    shortLabel: 'Water Tank',
    thumb: '/images/bathroom-cleaning.jpg',
  },
];

export const HERO_BANNERS: HeroBannerSlide[] = [
  {
    id: 'banner-deep',
    serviceId: 'full-home-deep-clean',
    badge: '14+ Hyderabad Areas',
    eyebrow: "HYDERABAD'S HOME CLEANING SPECIALISTS",
    headlineTop: 'A Cleaner Home',
    headlineAccent: 'A Happier You',
    subcopy:
      'Trusted cleaning services for homes and offices across Hyderabad. Fresh spaces, healthier living.',
    ctaLabel: 'Book a Cleaning',
    promoTag: 'Starts at ₹2,499',
    image: '/images/deep-cleaning.jpg',
    accentHex: '#4A7031',
    badgeBg: 'from-[#2D4726] to-[#4A7031]',
  },
  {
    id: 'banner-kitchen',
    serviceId: 'modular-kitchen-degrease',
    badge: 'Grease-Free Shine',
    eyebrow: 'SSV KITCHEN DE-GREASING',
    headlineTop: 'Spotless Kitchens',
    headlineAccent: 'Zero Grease',
    subcopy:
      'De-greasing of chimneys, hobs, cabinets, tiles, and countertops for a hygienic cooking space.',
    ctaLabel: 'Book Kitchen Clean',
    promoTag: 'Starts at ₹1,299',
    image: '/images/kitchen-cleaning.jpg',
    accentHex: '#3A5A32',
    badgeBg: 'from-[#1F331B] to-[#4A7031]',
  },
  {
    id: 'banner-bathroom',
    serviceId: 'spa-bathroom-sanitization',
    badge: '99.9% Germ-Free',
    eyebrow: 'SSV BATHROOM SANITIZATION',
    headlineTop: 'Crystal Clear Glass',
    headlineAccent: 'Spa Freshness',
    subcopy:
      'Descaling, tile and grout cleaning, and high-temp sanitization of bathroom fittings and fixtures.',
    ctaLabel: 'Book Bathroom Clean',
    promoTag: 'Starts at ₹699',
    image: '/images/bathroom-cleaning.jpg',
    accentHex: '#557A46',
    badgeBg: 'from-[#2D4726] to-[#6B8E4E]',
  },
  {
    id: 'banner-sofa',
    serviceId: 'sofa-upholstery-shampoo',
    badge: 'Same-Day Slots',
    eyebrow: 'SOFA & UPHOLSTERY CARE',
    headlineTop: 'Fresh Plush Sofas',
    headlineAccent: 'Allergen Free',
    subcopy:
      'HEPA vacuuming, shampooing, and stain treatment for sofas, mattresses, and carpets at your doorstep.',
    ctaLabel: 'Book Sofa Care',
    promoTag: 'Starts at ₹799',
    image: '/images/sofa-cleaning.jpg',
    accentHex: '#4A7031',
    badgeBg: 'from-[#1F331B] to-[#557A46]',
  },
  {
    id: 'banner-garden',
    serviceId: 'home-gardening-lawn-care',
    badge: 'Eco Lawn & Patio',
    eyebrow: 'SSV GARDENING & PATIO CARE',
    headlineTop: 'Lush Green Yards',
    headlineAccent: 'Neat & Thriving',
    subcopy:
      'Precision hedge trimming, lawn mowing, repotting, organic compost & patio pressure washing across Hyderabad.',
    ctaLabel: 'Book Gardening',
    promoTag: 'Starts at ₹999',
    image: '/images/gardening.jpg',
    accentHex: '#3A5A32',
    badgeBg: 'from-[#1F331B] to-[#4A7031]',
  },
];

export const CLEANING_SERVICES: CleaningService[] = [
  {
    id: 'full-home-deep-clean',
    category: 'deep-cleaning',
    categoryLabel: 'Deep Cleaning',
    title: 'Home Deep Cleaning',
    subtitle: 'Floor-to-ceiling cleaning of every room',
    badge: 'Most Booked',
    rating: 4.9,
    reviews: 1240,
    basePrice: 2499,
    originalPrice: 3299,
    image: '/images/deep-cleaning.jpg',
    gallery: ['/images/deep-cleaning.jpg', '/images/sofa-cleaning.jpg', '/images/kitchen-cleaning.jpg'],
    accentColor: '#3A5A32',
    gradient: 'from-[#1F331B] to-[#4A7031]',
    shortDesc: 'Floor-to-ceiling cleaning of every room, including hard-to-reach corners, fans, and switchboards.',
    description:
      'Our flagship full-home deep cleaning across Hyderabad restores every square foot of your apartment or villa. Includes single-disc floor scrubbing, HEPA upholstery vacuuming, window tracks, fans, switchboards, kitchen wipe-down, and bathroom disinfection using eco-safe formulas.',
    includes: [
      'HEPA vacuuming & floor machine scrubbing',
      'Window glass, tracks & balcony wash',
      'Fans, lights, switchboards & wardrobes',
      'Eco-safe antibacterial surface sanitization',
    ],
    unitLabel: 'Units',
    isPopular: true,
    variants: [
      { id: '1bhk', label: '1 BHK', price: 2499, duration: '3-4 hrs' },
      { id: '2bhk', label: '2 BHK', price: 3499, duration: '4-5 hrs' },
      { id: '3bhk', label: '3 BHK', price: 4499, duration: '5-6 hrs' },
      { id: 'villa', label: '4 BHK / Villa', price: 6299, duration: '7-8 hrs' },
    ],
  },
  {
    id: 'modular-kitchen-degrease',
    category: 'kitchen',
    categoryLabel: 'Kitchen Cleaning',
    title: 'Kitchen Cleaning',
    subtitle: 'Chimneys, hobs, cabinets & tiles',
    badge: 'Best Seller',
    rating: 4.9,
    reviews: 890,
    basePrice: 1299,
    originalPrice: 1799,
    image: '/images/kitchen-cleaning.jpg',
    gallery: ['/images/kitchen-cleaning.jpg', '/images/deep-cleaning.jpg'],
    accentColor: '#4A7031',
    gradient: 'from-[#2D4726] to-[#4A7031]',
    shortDesc: 'De-greasing of chimneys, hobs, cabinets, tiles and countertops for a hygienic cooking space.',
    description:
      'Stubborn cooking oil and soot vanish with our food-safe enzymatic degreasers and steam cleaning equipment. We clean exhaust fans, chimney filters, backsplash grout, sink plumbing, and cabinet exteriors/interiors.',
    includes: [
      'Chimney filter & hood degreasing',
      'Gas hob, burners & backsplash descaling',
      'Cabinet exterior & shelf sanitization',
      'Sink, faucet & countertop polishing',
    ],
    unitLabel: 'Kitchens',
    isPopular: true,
    variants: [
      { id: 'compact', label: 'Standard', price: 1299, duration: '2 hrs' },
      { id: 'with-chimney', label: 'With Chimney', price: 1699, duration: '2.5 hrs' },
      { id: 'full-appliances', label: 'Full + Fridge/Oven', price: 2199, duration: '3.5 hrs' },
    ],
  },
  {
    id: 'spa-bathroom-sanitization',
    category: 'bathroom',
    categoryLabel: 'Bathroom Cleaning',
    title: 'Bathroom Cleaning',
    subtitle: 'Descaling, grout & fixture sanitization',
    badge: '99.9% Germ-Free',
    rating: 4.8,
    reviews: 1054,
    basePrice: 699,
    originalPrice: 999,
    image: '/images/bathroom-cleaning.jpg',
    gallery: ['/images/bathroom-cleaning.jpg', '/images/deep-cleaning.jpg'],
    accentColor: '#557A46',
    gradient: 'from-[#2D4726] to-[#6B8E4E]',
    shortDesc: 'Descaling, tile and grout cleaning, and sanitization of fittings and fixtures.',
    description:
      'Restore showroom sparkle to your bathrooms. Our technicians remove hard-water limescale on glass partitions and chrome mixers, machine-scrub floor and wall tiles, steam-sanitize commodes and basins, and finish with a fresh scent.',
    includes: [
      'Glass partition hard-water stain removal',
      'Wall & floor tile grout machine scrub',
      'Chrome taps, showerheads & mirror polish',
      'High-temp steam toilet & drain sanitization',
    ],
    unitLabel: 'Bathrooms',
    isPopular: true,
    variants: [
      { id: '1bath', label: '1 Bathroom', price: 699, duration: '60 mins' },
      { id: '2bath', label: '2 Bathrooms', price: 1299, duration: '110 mins' },
      { id: '3bath', label: '3 Bathrooms', price: 1849, duration: '2.5 hrs' },
    ],
  },
  {
    id: 'sofa-upholstery-shampoo',
    category: 'sofa',
    categoryLabel: 'Sofa Cleaning',
    title: 'Sofa & Upholstery Cleaning',
    subtitle: 'Shampooing & stain treatment',
    badge: 'Quick Dry',
    rating: 4.9,
    reviews: 760,
    basePrice: 799,
    originalPrice: 1199,
    image: '/images/sofa-cleaning.jpg',
    gallery: ['/images/sofa-cleaning.jpg', '/images/deep-cleaning.jpg'],
    accentColor: '#4A7031',
    gradient: 'from-[#1F331B] to-[#557A46]',
    shortDesc: 'Shampooing and stain treatment for sofas, mattresses, and carpets.',
    description:
      'Breathe easier on spotless cushions. Using HEPA extraction and fabric-safe foam, we lift embedded dust mites, coffee spills, pet hair, and odors from fabric, velvet, or leatherette sofas without soaking the foam core.',
    includes: [
      'Dry HEPA dust & allergen extraction',
      'Fabric-safe foam agitation & spot lift',
      'Wet vacuum extraction (dries in 3 hrs)',
      'Cushion deodorizing & fabric conditioning',
    ],
    unitLabel: 'Sets',
    isPopular: true,
    variants: [
      { id: '3seat', label: '3 Seater', price: 799, duration: '45 mins' },
      { id: '5seat', label: '5 Seater', price: 1199, duration: '75 mins' },
      { id: 'lshape', label: 'L-Shape / 7 Seat', price: 1599, duration: '95 mins' },
    ],
  },
  {
    id: 'home-gardening-lawn-care',
    category: 'gardening',
    categoryLabel: 'Home Gardening',
    title: 'Garden, Lawn & Patio Care',
    subtitle: 'Trimming, weeding, potting & wash',
    badge: 'Eco Care',
    rating: 4.8,
    reviews: 430,
    basePrice: 999,
    originalPrice: 1399,
    image: '/images/gardening.jpg',
    gallery: ['/images/gardening.jpg', '/images/deep-cleaning.jpg'],
    accentColor: '#3A5A32',
    gradient: 'from-[#1F331B] to-[#4A7031]',
    shortDesc: 'Lawn mowing, hedge shaping, soil aeration, organic compost & patio jet wash.',
    description:
      'Keep your outdoor oasis lush and tidy all year round. Our trained horticulturists handle lawn mowing, ornamental hedge trimming, weed clearing, pot repotting with organic nutrients, and pressure-washing of garden stone pathways.',
    includes: [
      'Precision lawn mowing & edge trimming',
      'Hedge pruning & dead-leaf clearing',
      'Organic compost & pest-safe misting',
      'Patio & stone pathway pressure wash',
    ],
    unitLabel: 'Sessions',
    isPopular: true,
    variants: [
      { id: 'balcony', label: 'Balcony / Terrace', price: 999, duration: '90 mins' },
      { id: 'lawn', label: 'Standard Lawn', price: 1699, duration: '2.5 hrs' },
      { id: 'estate', label: 'Full Villa Garden', price: 2799, duration: '4 hrs' },
    ],
  },
  {
    id: 'water-tank-cleaning',
    category: 'water-tank',
    categoryLabel: 'Water Tank',
    title: 'Water Tank Cleaning',
    subtitle: 'Overhead & underground sanitization',
    badge: 'Same-Day',
    rating: 4.9,
    reviews: 615,
    basePrice: 899,
    originalPrice: 1299,
    image: '/images/bathroom-cleaning.jpg',
    gallery: ['/images/bathroom-cleaning.jpg'],
    accentColor: '#3A5A32',
    gradient: 'from-[#1F331B] to-[#6B8E4E]',
    shortDesc: 'Sludge removal and sanitization of overhead and underground water tanks.',
    description:
      'Ensure safe, clean water for your family. Our multi-stage mechanized process drains sludge, high-pressure washes tank walls, vacuums residual dirt, and applies food-grade antibacterial sanitization for overhead and sump tanks.',
    includes: [
      'Complete dewatering & sludge removal',
      'High-pressure rotary wall & floor wash',
      'Vacuum suction of residual sediment',
      'Antibacterial safe-water sanitization',
    ],
    unitLabel: 'Tanks',
    isPopular: false,
    variants: [
      { id: '1000l', label: 'Up to 1000L', price: 899, duration: '60 mins' },
      { id: '2000l', label: '1000L – 2000L', price: 1299, duration: '90 mins' },
      { id: 'sump', label: 'Sump + Overhead', price: 1999, duration: '2 hrs' },
    ],
  },
  {
    id: 'move-in-deep-clean',
    category: 'deep-cleaning',
    categoryLabel: 'Deep Cleaning',
    title: 'Apartment & Villa Cleaning',
    subtitle: 'Move-in, move-out & periodic upkeep',
    badge: 'New Home',
    rating: 4.9,
    reviews: 512,
    basePrice: 2899,
    originalPrice: 3699,
    image: '/images/deep-cleaning.jpg',
    gallery: ['/images/deep-cleaning.jpg', '/images/bathroom-cleaning.jpg'],
    accentColor: '#1F331B',
    gradient: 'from-[#1F331B] to-[#4A7031]',
    shortDesc: 'Full-property cleaning for move-in, move-out, or periodic upkeep across Hyderabad.',
    description:
      'Moving into a freshly painted or new apartment in Hyderabad? We remove stubborn paint drops, silicone marks, fine construction dust inside wardrobes and lofts, and deep-sanitize bathrooms and kitchens so you can unpack into perfection.',
    includes: [
      'Paint-speck & sticker residue scraping',
      'Inside empty wardrobes, lofts & drawers',
      'Floor buffing & high-dusting',
      'Complete kitchen & bath disinfection',
    ],
    unitLabel: 'Homes',
    isPopular: false,
    variants: [
      { id: '1bhk', label: '1 BHK', price: 2899, duration: '4 hrs' },
      { id: '2bhk', label: '2 BHK', price: 3899, duration: '5.5 hrs' },
      { id: '3bhk', label: '3 BHK', price: 4899, duration: '7 hrs' },
    ],
  },
  {
    id: 'carpet-mattress-care',
    category: 'sofa',
    categoryLabel: 'Sofa Cleaning',
    title: 'Carpet, Rug & Mattress Care',
    subtitle: 'Deep stain lift & allergen removal',
    badge: 'Allergy Shield',
    rating: 4.9,
    reviews: 410,
    basePrice: 849,
    originalPrice: 1199,
    image: '/images/sofa-cleaning.jpg',
    gallery: ['/images/sofa-cleaning.jpg'],
    accentColor: '#4A7031',
    gradient: 'from-[#2D4726] to-[#84A955]',
    shortDesc: 'Gentle fiber shampooing for area rugs & deep dust-mite extraction for mattresses.',
    description:
      'Protect your family from hidden allergens in rugs and mattresses. Our dual-action HEPA beater brush and low-moisture shampoo restore carpet vibrancy and leave mattresses fresh and sanitized.',
    includes: [
      'Deep vibration dust-mite extraction',
      'Spot stain pre-treatment',
      'Low-moisture rotary shampoo',
      'Fresh botanical deodorizing mist',
    ],
    unitLabel: 'Items',
    isPopular: false,
    variants: [
      { id: 'single', label: '1 Rug / Single Bed', price: 849, duration: '45 mins' },
      { id: 'queen', label: 'Queen / Large Rug', price: 1199, duration: '60 mins' },
      { id: 'king', label: 'King + 2 Cushions', price: 1499, duration: '75 mins' },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Book',
    desc: 'Pick services online, call, or WhatsApp us at +91 77299 46387 with your Hyderabad address.',
  },
  {
    step: '02',
    title: 'Clean',
    desc: 'Our trained, verified team arrives on schedule with professional HEPA & steam equipment.',
  },
  {
    step: '03',
    title: 'Inspect',
    desc: 'Walk through every room, kitchen, bath, sofa, or garden with our quality checklist.',
  },
  {
    step: '04',
    title: 'Enjoy',
    desc: 'Walk into a spotless, sanitized home — and book your next clean whenever you need it.',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Which areas in Hyderabad do you cover?',
    a: 'We currently serve Gachibowli, Hitech City, Madhapur, Kondapur, Miyapur, Kukatpally, Jubilee Hills, Banjara Hills, Secunderabad, Uppal, LB Nagar, Manikonda, Nallagandla, Attapur, and surrounding parts of Hyderabad.',
  },
  {
    q: 'Do you provide same-day home cleaning service?',
    a: 'Yes, same-day appointments are available in most serviceable areas, subject to team availability. Call or WhatsApp us at +91 77299 46387 to check a slot for today.',
  },
  {
    q: 'What cleaning products do you use?',
    a: 'Our team uses professional-grade, eco-certified cleaning products and HEPA/steam equipment suited to each surface, safe for children, pets, and people with allergies.',
  },
  {
    q: 'How do I get a price quote?',
    a: 'Add services to your Booking Bag for an instant estimate, or call/WhatsApp us with your home size and our team will share a clear quote before booking.',
  },
];
