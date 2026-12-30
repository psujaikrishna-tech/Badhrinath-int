export const BUSINESS_INFO = {
  name: 'Badrinath realtors and interior',
  displayName: 'Badrinath Realtors & Interior',
  tagline: 'Building Dreams, Creating Spaces, Delivering Trust.',
  category: 'Real estate builders & construction company',
  cityState: 'Chennai, Tamil Nadu',
  neighborhood: 'Villivakkam, Chennai',
  rating: 4.9,
  reviewCount: 17,
  reviewLabel: '17 Google reviews',
  address:
    'Lakshmi Apartments, Sri Aiyappa Nagar 7th St, Baba Nagar, Villivakkam, Chennai, Tamil Nadu 600049',
  phoneDisplay: '080561 59521',
  phoneTel: 'tel:08056159521',
  whatsappNumber: '918056159521',
  hours: 'Open · Closes 9 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Badrinath realtors and interior, Lakshmi Apartments, Sri Aiyappa Nagar 7th St, Baba Nagar, Villivakkam, Chennai, Tamil Nadu 600049'
    ),
} as const;

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTag: string;
  description: string;
  highlights: string[];
  materialPalette: string;
  icon: 'building' | 'compass' | 'utensils' | 'layers' | 'layout' | 'wrench';
  colSpan: 'wide' | 'normal';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'construction',
    index: '01',
    title: 'Real Estate & Construction',
    shortTag: 'Ground-up residential & commercial',
    description:
      'End-to-end property construction and structural execution across Chennai, covering planning, foundation, brickwork, electrical, and finishing.',
    highlights: ['Site assessment & floor planning', 'Structural & civil execution', 'On-site supervision in Chennai'],
    materialPalette: 'Reinforced concrete · Natural stone · Steel',
    icon: 'building',
    colSpan: 'wide',
  },
  {
    id: 'interiors',
    index: '02',
    title: 'Turnkey Interior Design',
    shortTag: 'Full home styling & execution',
    description:
      'Coordinated spatial design from floorplan layout to joinery, lighting, and surface finishes so every room shares one cohesive language.',
    highlights: ['3D layout visualization', 'Material & finish selection', 'End-to-end execution'],
    materialPalette: 'Travertine · Brushed brass · Smoked walnut',
    icon: 'compass',
    colSpan: 'normal',
  },
  {
    id: 'kitchens',
    index: '03',
    title: 'Modular Kitchens',
    shortTag: 'Storage-first culinary spaces',
    description:
      'Ergonomic modular kitchens pairing durable countertops, lacquered shutters, backlit glass display units, and concealed task lighting.',
    highlights: ['Moisture-resistant cabinetry', 'Under-cabinet linear lighting', 'Glass & brass accent trims'],
    materialPalette: 'Deep teal lacquer · Graphite glass · Marble',
    icon: 'utensils',
    colSpan: 'normal',
  },
  {
    id: 'wardrobes',
    index: '04',
    title: 'Custom Sliding Wardrobes',
    shortTag: 'Floor-to-ceiling joinery',
    description:
      'Bespoke sliding and loft wardrobe systems engineered for quiet hardware glide, integrated LED shelving, and refined color-blocked or wood-grain shutters.',
    highlights: ['Aluminum-framed sliding tracks', 'Integrated warm strip lighting', 'Overhead loft cabinetry'],
    materialPalette: 'Walnut veneer · Tinted glass · Champagne bronze',
    icon: 'layers',
    colSpan: 'normal',
  },
  {
    id: 'ceilings',
    index: '05',
    title: 'Feature Walls & False Ceilings',
    shortTag: 'Architectural lighting & focal walls',
    description:
      'Statement TV feature walls with veined marble cladding, metallic inlay strips, fluted wood paneling, and coffered cove-lit ceilings.',
    highlights: ['Fluted wood slat paneling', 'Coffered & recessed cove ceilings', 'Floating media consoles'],
    materialPalette: 'Veined cream marble · Espresso slats · Brass',
    icon: 'layout',
    colSpan: 'wide',
  },
  {
    id: 'renovation',
    index: '06',
    title: 'Renovation & Space Planning',
    shortTag: 'Modernizing existing homes',
    description:
      'Targeted interior upgrades and layout remodeling to refresh aging apartments, independent houses, and commercial offices without compromise.',
    highlights: ['Flooring & ceiling upgrades', 'Partition & lighting rework', 'Realty advisory support'],
    materialPalette: 'Warm ivory · Matte slate · Brushed metal',
    icon: 'wrench',
    colSpan: 'normal',
  },
];

export type GalleryCategory = 'All' | 'Interiors' | 'Kitchens' | 'Wardrobes' | 'Ceilings';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Interiors',
  'Kitchens',
  'Wardrobes',
  'Ceilings',
];

export interface ProjectWork {
  id: string;
  index: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'landscape' | 'portrait';
  image: string;
  alt: string;
}

export const PROJECTS: ProjectWork[] = [
  {
    id: 'work-01',
    index: '01',
    title: 'Living Room & Entertainment Unit',
    category: 'Interiors',
    aspect: 'landscape',
    image: '/assets/projects/living-room.png',
    alt: 'Completed living room interior with recliner seating and custom backlit TV wall unit',
  },
  {
    id: 'work-02',
    index: '02',
    title: 'Marble Feature Wall & Coffered Ceiling',
    category: 'Ceilings',
    aspect: 'portrait',
    image: '/assets/projects/tv-wall-ceiling.png',
    alt: 'Veined marble TV feature wall with diagonal brass inlays, dark fluted wood slats, and cove-lit coffered ceiling',
  },
  {
    id: 'work-03',
    index: '03',
    title: 'Modular Kitchen & Backlit Cabinets',
    category: 'Kitchens',
    aspect: 'portrait',
    image: '/assets/projects/modular-kitchen.png',
    alt: 'Modern teal and dark graphite modular kitchen with backlit glass upper cabinets and marble backsplash',
  },
  {
    id: 'work-04',
    index: '04',
    title: 'Etched Glass Partition & Stone Foyer',
    category: 'Interiors',
    aspect: 'landscape',
    image: '/assets/projects/foyer-entryway.png',
    alt: 'Entryway foyer featuring frosted floral etched glass partition, hanging pendant lamps, and lit sandstone wall',
  },
  {
    id: 'work-05',
    index: '05',
    title: 'Walnut Sliding Wardrobe & Loft',
    category: 'Wardrobes',
    aspect: 'portrait',
    image: '/assets/projects/walnut-wardrobe.png',
    alt: 'Walnut wood-grain sliding wardrobe with white accent panels, overhead loft storage, and floating console',
  },
  {
    id: 'work-06',
    index: '06',
    title: 'Glass Sliding Wardrobe with LED Shelving',
    category: 'Wardrobes',
    aspect: 'portrait',
    image: '/assets/projects/glass-wardrobe.png',
    alt: 'Color-blocked lacquered glass sliding wardrobe revealing warm LED-lit interior shelves and drawers',
  },
];

export interface GoogleReview {
  id: string;
  author: string;
  meta: string;
  rating: number;
  timeAgo: string;
  headline?: string;
  text: string;
  avatarUrl?: string;
  avatarInitial?: string;
  avatarBg?: string;
  photosStrip: string;
  photosAlt: string;
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'review-kezia',
    author: 'Kezia samuel',
    meta: '2 reviews · 9 photos',
    rating: 5,
    timeAgo: '4 months ago',
    text: 'Really impressed with Badrinath Realtors & Interior. They listened to our requirements and suggested suitable solutions within our budget. The overall experience was smooth and hassle-free. Highly recommended!',
    avatarInitial: 'K',
    avatarBg: '#c95224',
    photosStrip: '/assets/reviews/kezia-photos.png',
    photosAlt: 'Project photographs shared by Kezia samuel on Google Reviews',
  },
  {
    id: 'review-wahid',
    author: 'Wahid Bhai',
    meta: '1 review · 10 photos',
    rating: 5,
    timeAgo: '4 months ago',
    headline: 'Excellent Service & Quality',
    text: 'I had a great experience with Badrinath Realtors & Interior. Their team is professional, friendly, and committed to delivering quality work. From property services to interior design, they provide excellent guidance and complete the work with great attention to detail Highly recommended for anyone looking for reliable real estate and interior solutions. Great quality, reasonable pricing, and excellent customer service!',
    avatarUrl: '/assets/reviews/wahid-avatar.png',
    photosStrip: '/assets/reviews/wahid-photos.png',
    photosAlt: 'Project photographs shared by Wahid Bhai on Google Reviews',
  },
];

export const PROJECT_TYPES = [
  'Real Estate & Construction',
  'Turnkey Interior Design',
  'Modular Kitchen',
  'Custom Sliding Wardrobe',
  'Feature Wall & False Ceiling',
  'Renovation & Space Planning',
  'General Inquiry',
] as const;

export function buildWhatsAppUrl(params: {
  name: string;
  phone: string;
  projectType: string;
  notes?: string;
}): string {
  const lines = [
    `Hello ${BUSINESS_INFO.name},`,
    '',
    `I would like to book a free consultation.`,
    `Name: ${params.name.trim()}`,
    `Phone: ${params.phone.trim()}`,
    `Project Type: ${params.projectType}`,
  ];
  if (params.notes && params.notes.trim()) {
    lines.push(`Details: ${params.notes.trim()}`);
  }
  const message = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${message}`;
}
