import type { Project, ServiceItem, SiteSettings } from './types';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  businessName: 'Kestrel Construction',
  ownerName: 'Daniel Mercer',
  heroHeadline: 'Residential and commercial construction built to specification.',
  heroSubheadline:
    'Direct site supervision from foundation to handover. Call or message on WhatsApp to discuss plans, timelines, and site visits.',
  heroImageUrl: '/images/hero-construction.jpg',
  aboutHeadline: 'Direct oversight on every build.',
  aboutDescription:
    'Kestrel Construction handles ground-up residential builds, commercial structures, and full architectural renovations. Every project is managed directly by the site owner with clear schedules, transparent material sourcing, and disciplined workmanship.',
  phoneNumber: '+1 (512) 555-0194',
  whatsappNumber: '+15125550194',
  whatsappDefaultMessage:
    'Hello, I would like to discuss a construction project and request an estimate.',
  email: 'contact@kestrelconstruction.example',
  address: '418 Industrial Way, Suite 102, Austin, TX',
  workingHours: 'Mon – Sat, 7:30 AM – 6:00 PM',
  serviceArea: 'Greater Metro Area & Surrounding Districts',
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'seed-cedar-ridge-house',
    title: 'Cedar Ridge Residence',
    category: 'Residential',
    location: 'Westlake',
    year: '2026',
    description:
      'Two-story cast-in-place concrete and Western red cedar home featuring structural glazing and cantilevered roof slabs.',
    imageUrl: '/images/hero-construction.jpg',
    published: true,
    sortOrder: 1,
  },
  {
    id: 'seed-harbor-office',
    title: 'Harbor Street Studio Building',
    category: 'Commercial',
    location: 'East District',
    year: '2025',
    description:
      'Low-rise commercial build combining board-formed concrete elevations, structural steel framing, and acoustic storefront glass.',
    imageUrl: '/images/project-commercial.jpg',
    published: true,
    sortOrder: 2,
  },
  {
    id: 'seed-hillside-limestone',
    title: 'Hillside Limestone Villa',
    category: 'Residential',
    location: 'North Hills',
    year: '2025',
    description:
      'Custom masonry residence with cut limestone cladding, fabricated steel exterior stairs, and engineered stormwater drainage.',
    imageUrl: '/images/project-residential.jpg',
    published: true,
    sortOrder: 3,
  },
  {
    id: 'seed-midtown-frame',
    title: 'Midtown Concrete & Steel Core',
    category: 'Structural',
    location: 'Central Business District',
    year: '2026',
    description:
      'Reinforced concrete column grid and wide-flange steel girder frame completed ahead of schedule with full structural inspection.',
    imageUrl: '/images/project-structural.jpg',
    published: true,
    sortOrder: 4,
  },
  {
    id: 'seed-oak-loft-renovation',
    title: 'Oak & Concrete Interior Rebuild',
    category: 'Renovation',
    location: 'South Terrace',
    year: '2025',
    description:
      'Complete structural interior remodel with honed concrete slabs, exposed white oak trusses, and thermal steel-framed glazing.',
    imageUrl: '/images/project-renovation.jpg',
    published: true,
    sortOrder: 5,
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'seed-custom-builds',
    title: 'Custom Residential Construction',
    description:
      'Ground-up homes managed from site grading and foundation pours through framing, MEP coordination, and final finish.',
    sortOrder: 1,
    active: true,
  },
  {
    id: 'seed-commercial-structures',
    title: 'Commercial & Mixed-Use Builds',
    description:
      'Concrete, masonry, and structural steel facilities built to architectural drawings, municipal codes, and fixed delivery milestones.',
    sortOrder: 2,
    active: true,
  },
  {
    id: 'seed-structural-works',
    title: 'Structural Concrete & Steel Works',
    description:
      'Reinforced foundations, retaining walls, load-bearing steel frames, and structural additions engineered for long-term durability.',
    sortOrder: 3,
    active: true,
  },
  {
    id: 'seed-renovations',
    title: 'Full Architectural Renovations',
    description:
      'Complete structural alterations, wall removals, exterior envelope upgrades, and interior rebuilds for residential and commercial spaces.',
    sortOrder: 4,
    active: true,
  },
];
