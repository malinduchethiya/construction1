import type { FaqItem, Project, ServiceItem, SiteSettings, Testimonial } from './types';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  businessName: 'Floormaster',
  ownerName: 'General contractors · Est. 1998',
  heroHeadline: 'Built for what’s next.',
  heroSubheadline:
    'We turn ambitious ideas into enduring spaces—with clarity, craft, and absolute accountability.',
  heroImageUrl: '/images/hero-construction.jpg',
  aboutHeadline: 'We don’t just construct buildings.',
  aboutDescription: 'We build confidence into every square foot.',
  phoneNumber: '+1 512 555 0187',
  whatsappNumber: '+15125550187',
  whatsappDefaultMessage:
    'Hello Floormaster, I would like to discuss a construction project and request an estimate.',
  email: 'contact@floormaster.co',
  address: '2201 East 5th Street, Austin, TX 78702',
  workingHours: 'Mon – Sat, 7:30 AM – 6:00 PM',
  serviceArea: 'Commercial, residential, and industrial construction',
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'seed-northline-hq',
    title: 'Northline Headquarters',
    category: 'Commercial',
    location: 'Austin, Texas · 164,000 sq ft',
    year: '2024',
    description:
      'Contemporary board-formed concrete and matte structural steel commercial headquarters engineered for high thermal performance and open workspace spans.',
    imageUrl: '/images/project-commercial.jpg',
    published: true,
    sortOrder: 1,
  },
  {
    id: 'seed-ridge-house',
    title: 'Ridge House',
    category: 'Residential',
    location: 'Boulder, Colorado · 8,400 sq ft',
    year: '2023',
    description:
      'Custom limestone and steel residential build set along a wooded slope with cantilevered roof overhangs and precision exterior stair fabrication.',
    imageUrl: '/images/project-residential.jpg',
    published: true,
    sortOrder: 2,
  },
  {
    id: 'seed-midtown-frame',
    title: 'Midtown Concrete & Steel Core',
    category: 'Structural',
    location: 'Austin, Texas · 92,000 sq ft',
    year: '2025',
    description:
      'Reinforced concrete column grid and wide-flange steel girder frame completed ahead of schedule with full structural inspection and zero safety incidents.',
    imageUrl: '/images/project-structural.jpg',
    published: true,
    sortOrder: 3,
  },
  {
    id: 'seed-oak-renovation',
    title: 'South Terrace Interior Rebuild',
    category: 'Renovation',
    location: 'Denver, Colorado · 5,200 sq ft',
    year: '2025',
    description:
      'Full architectural renovation featuring honed concrete floors, exposed white oak structural trusses, and floor-to-ceiling thermal steel glazing.',
    imageUrl: '/images/project-renovation.jpg',
    published: true,
    sortOrder: 4,
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'seed-pre-construction',
    title: 'Pre-construction',
    description:
      'Early planning, cost certainty, scheduling, and risk analysis before the first shovel hits the ground.',
    sortOrder: 1,
    active: true,
  },
  {
    id: 'seed-general-contracting',
    title: 'General contracting',
    description:
      'Disciplined site leadership and transparent communication from mobilization through closeout.',
    sortOrder: 2,
    active: true,
  },
  {
    id: 'seed-design-build',
    title: 'Design + build',
    description:
      'One accountable team uniting design intelligence and construction expertise under one contract.',
    sortOrder: 3,
    active: true,
  },
  {
    id: 'seed-renovations',
    title: 'Renovations',
    description:
      'Complex transformations managed around active operations, tight timelines, and exacting details.',
    sortOrder: 4,
    active: true,
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'seed-review-northline',
    clientName: 'David Reyes',
    clientRole: 'VP of Operations, Northline Logistics',
    projectRef: 'Northline Headquarters · 164,000 sq ft',
    quote:
      'Weekly cost tracking and site logs meant zero surprises at handover. Floormaster delivered our concrete and steel headquarters three weeks ahead of our lease deadline.',
    published: true,
    sortOrder: 1,
  },
  {
    id: 'seed-review-ridge',
    clientName: 'Hannah Patel',
    clientRole: 'Homeowner',
    projectRef: 'Ridge House · Custom Residence',
    quote:
      'Building on a sloped limestone lot can easily spiral over budget. Their site superintendent caught grading issues during pre-construction and kept every trade on schedule.',
    published: true,
    sortOrder: 2,
  },
  {
    id: 'seed-review-terrace',
    clientName: 'Martin Kowalski',
    clientRole: 'Principal Architect, Studio K',
    projectRef: 'South Terrace Interior Rebuild',
    quote:
      'Few general contractors execute architectural concrete and exposed steel joinery to millimeter tolerances. We bring them in early whenever constructability matters.',
    published: true,
    sortOrder: 3,
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'seed-faq-permits',
    question: 'Do you handle city permits, structural engineering, and inspections?',
    answer:
      'Yes. For design-build and general contracting scopes we coordinate structural engineering stamps, municipal building permits, utility releases, and every scheduled code inspection from footing pour to certificate of occupancy.',
    published: true,
    sortOrder: 1,
  },
  {
    id: 'seed-faq-pricing',
    question: 'How are contracts structured—fixed price or cost-plus?',
    answer:
      'Once architectural drawings and specifications are complete, we offer both Guaranteed Maximum Price (GMP) and fixed-price contracts. Every bid includes an open-book trade breakdown so you see material, labor, and contingency lines clearly.',
    published: true,
    sortOrder: 2,
  },
  {
    id: 'seed-faq-payments',
    question: 'How does the construction payment schedule work?',
    answer:
      'Payments are tied strictly to verified construction milestones—mobilization, foundation approval, structural dry-in, mechanical rough-in inspection, substantial completion, and final punch-list sign-off. No large upfront deposits.',
    published: true,
    sortOrder: 3,
  },
  {
    id: 'seed-faq-timeline',
    question: 'How soon can you visit our site and prepare a formal proposal?',
    answer:
      'We schedule on-site walkthroughs within 48 hours of your call or WhatsApp message. Following site review and drawing intake, itemized proposals are typically delivered within 7 to 10 business days.',
    published: true,
    sortOrder: 4,
  },
  {
    id: 'seed-faq-warranty',
    question: 'What workmanship and structural warranties come with a completed build?',
    answer:
      'Every project includes a 2-year workmanship and MEP warranty plus a 10-year structural warranty backed by full general liability and builder’s risk insurance, along with an as-built maintenance binder at closeout.',
    published: true,
    sortOrder: 5,
  },
];

