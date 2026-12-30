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

export type GalleryCategory = 'All' | 'Construction' | 'Interiors' | 'Kitchens' | 'Wardrobes' | 'Ceilings';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Construction',
  'Interiors',
  'Kitchens',
  'Wardrobes',
  'Ceilings',
];

export interface WorkSlot {
  id: string;
  slotNumber: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'landscape' | 'portrait' | 'square';
  label: string;
  ratioLabel: string;
}

export const INITIAL_WORK_SLOTS: WorkSlot[] = [
  {
    id: 'slot-01',
    slotNumber: '01',
    category: 'Interiors',
    aspect: 'landscape',
    label: 'Project photo slot',
    ratioLabel: '16:9 Wide',
  },
  {
    id: 'slot-02',
    slotNumber: '02',
    category: 'Kitchens',
    aspect: 'square',
    label: 'Project photo slot',
    ratioLabel: '4:3 Standard',
  },
  {
    id: 'slot-03',
    slotNumber: '03',
    category: 'Wardrobes',
    aspect: 'square',
    label: 'Project photo slot',
    ratioLabel: '4:3 Standard',
  },
  {
    id: 'slot-04',
    slotNumber: '04',
    category: 'Ceilings',
    aspect: 'landscape',
    label: 'Project photo slot',
    ratioLabel: '16:9 Wide',
  },
  {
    id: 'slot-05',
    slotNumber: '05',
    category: 'Construction',
    aspect: 'square',
    label: 'Project photo slot',
    ratioLabel: '4:3 Standard',
  },
  {
    id: 'slot-06',
    slotNumber: '06',
    category: 'Interiors',
    aspect: 'square',
    label: 'Project photo slot',
    ratioLabel: '4:3 Standard',
  },
];

export interface ReviewSlot {
  id: string;
  slotNumber: string;
  label: string;
}

export const REVIEW_SLOTS: ReviewSlot[] = [
  { id: 'rev-01', slotNumber: '01', label: 'Google review screenshot slot' },
  { id: 'rev-02', slotNumber: '02', label: 'Google review screenshot slot' },
  { id: 'rev-03', slotNumber: '03', label: 'Google review screenshot slot' },
  { id: 'rev-04', slotNumber: '04', label: 'Google review screenshot slot' },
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
