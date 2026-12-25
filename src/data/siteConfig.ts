/**
 * Central editable configuration for DipeshWorks (dipeshworks.in).
 * Update contact placeholders, social links, and featured project details here.
 */

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_workspace_dark_1798179585481.jpg',
  alt: 'Minimalist dark developer workspace with sleek monitor displaying clean web interface layout under warm ambient lighting',
};

export const SITE_CONFIG = {
  brandName: 'DipeshWorks',
  domain: 'dipeshworks.in',
  ownerName: 'Dipesh',
  copyrightYear: 2026,
  tagline: 'Web Design & Development',

  // Contact details
  contact: {
    email: 'dipeshkhola80@gmail.com',
    whatsappNumber: '919205454136',
    whatsappDisplay: '+91 9205454136',
    locationPlaceholder: 'India · Available Worldwide',
    responseTime: 'Usually responds within 24 hours',
  },
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Why Me', href: '#why-choose-me' },
];

export const HERO_PILLARS = [
  {
    title: 'Thoughtful Design',
    description: 'Tailored layouts built around your brand identity and audience.',
  },
  {
    title: 'Responsive Craft',
    description: 'Consistent experience across phones, tablets, and wide desktops.',
  },
  {
    title: 'Direct Partnership',
    description: 'Clear communication straight from initial brief to launch day.',
  },
];

export const ABOUT_CONTENT = {
  eyebrow: 'About',
  heading: 'The person behind DipeshWorks',
  lead: 'I design and build clean, dependable websites that help small businesses and startups look credible online and turn visitors into inquiries.',
  paragraphs: [
    'Hi, I am Dipesh — an independent web designer and developer focused on creating modern websites that balance sharp visual craft with everyday usability. Too many small business sites feel cluttered, slow, or outdated on mobile. My goal is to solve that with thoughtful structure, legible typography, and fast-loading code.',
    'Every website is built from the ground up around your actual business goals: clearly explaining what you offer, making it effortless for visitors to reach you, and giving you a solid foundation that stays easy to update as you grow.',
  ],
  details: [
    { label: 'Focus', value: 'Business Websites & Landing Pages' },
    { label: 'Approach', value: 'Minimal, Mobile-First, Performance-Driven' },
    { label: 'Collaboration', value: 'Direct from Concept to Deployment' },
  ],
};

export interface FeaturedProject {
  id: string;
  category: string;
  label: string;
  title: string;
  subtitle: string;
  summary: string;
  challenge: string;
  solution: string;
  desktopImage: string;
  desktopImageAlt: string;
  // Set liveUrl to your external deployed URL when ready; leave empty to launch the built-in interactive preview modal
  externalLiveUrl: string;
  metadata: {
    type: string;
    role: string;
    scope: string;
  };
  features: {
    title: string;
    detail: string;
  }[];
  technologies: string[];
}

export const FEATURED_PROJECT: FeaturedProject = {
  id: 'arctic-bean-roasters',
  category: 'Featured Demo Project',
  label: 'Concept Case Study',
  title: 'Arctic Bean Roasters',
  subtitle: 'A refined storefront and editorial brand website for an artisanal specialty coffee roastery.',
  summary:
    'Designed as a demonstration of how a modern local brand can present its craft online with warmth, clarity, and effortless mobile browsing.',
  challenge:
    'Small hospitality and specialty product brands often rely on crowded templates that bury their best photography and confuse mobile shoppers looking for key menu or ordering details.',
  solution:
    'A calm, dark-mode editorial layout anchored by warm amber highlights, disciplined typography, clean product navigation, and frictionless inquiry and ordering flows built to feel cohesive on every screen size.',
  desktopImage: '/src/assets/images/featured_project_desktop_1798179587092.jpg',
  desktopImageAlt:
    'Arctic Bean Roasters concept website displayed on a matte space-black laptop resting on honed dark basalt stone',
  externalLiveUrl: '',
  metadata: {
    type: 'Demo Showcase Website',
    role: 'Design & Front-End Development',
    scope: 'Brand Presentation, Menu Explorer, Responsive Layout',
  },
  features: [
    {
      title: 'Editorial Hero & Brand Storytelling',
      detail: 'Full-width visual focus designed to communicate quality and atmosphere within the first second.',
    },
    {
      title: 'Interactive Menu & Roast Filtering',
      detail: 'Clean client-side category switching between Espresso, Pour Over, and Single-Origin Beans without page reloads.',
    },
    {
      title: 'Responsive Desktop-to-Mobile Architecture',
      detail: 'Balanced spacing, legible dark-surface contrast, and thumb-friendly controls crafted for phones and tablets.',
    },
    {
      title: 'Streamlined Contact & Wholesale Inquiry',
      detail: 'Focused conversion path guiding cafe partners and retail customers directly toward placing an inquiry.',
    },
  ],
  technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Firebase Hosting'],
};

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  selectValue: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Business Website Development',
    description:
      'Complete, professional multi-section websites tailored for small businesses, studios, and local services ready to establish a strong online presence.',
    deliverables: [
      'Custom responsive layout',
      'Clear service & about sections',
      'SEO-friendly structure & metadata',
      'Contact & WhatsApp integration',
    ],
    selectValue: 'Business Website Development',
  },
  {
    number: '02.',
    title: 'Landing Page Design',
    description:
      'Focused single-page websites engineered around one clear goal — capturing leads, launching a new product, or presenting a core offer persuasively.',
    deliverables: [
      'Conversion-oriented copy hierarchy',
      'Strong primary call-to-action flow',
      'Fast-loading lightweight assets',
      'Mobile-ready inquiry form',
    ],
    selectValue: 'Landing Page Design',
  },
  {
    number: '03.',
    title: 'Portfolio Websites',
    description:
      'Clean, distinctive personal and creative portfolios built to present your best work with visual restraint, clear case studies, and direct client inquiries.',
    deliverables: [
      'Editorial project presentation',
      'Case study structure',
      'Easy-to-update content config',
      'Social & email links',
    ],
    selectValue: 'Portfolio Websites',
  },
  {
    number: '04.',
    title: 'Responsive Website Design',
    description:
      'Refining existing layouts or building mobile-first interfaces so your website looks sharp, reads comfortably, and functions smoothly on every device.',
    deliverables: [
      'Phone, tablet & desktop parity',
      'Accessible typography & contrast',
      'Touch-friendly navigation & buttons',
      'Clean, maintainable front-end code',
    ],
    selectValue: 'Responsive Website Design',
  },
];

export interface StrengthItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ME: StrengthItem[] = [
  {
    number: '01.',
    title: 'Modern design',
    description:
      'Clean, restrained visual direction tailored to your brand instead of generic, cluttered templates that blend into the crowd.',
  },
  {
    number: '02.',
    title: 'Mobile-friendly websites',
    description:
      'Designed and tested to feel natural on phones, tablets, and desktops so every visitor gets the same polished experience.',
  },
  {
    number: '03.',
    title: 'Fast-loading performance',
    description:
      'Lightweight front-end architecture, clean asset handling, and zero unnecessary bloat so pages load swiftly and stay responsive.',
  },
  {
    number: '04.',
    title: 'Clean user experience',
    description:
      'Straightforward navigation, readable typography, and clear calls to action that guide visitors effortlessly toward reaching out.',
  },
  {
    number: '05.',
    title: 'Direct communication',
    description:
      'You work directly with the person designing and building your website — simple updates, clear timelines, and no handoff confusion.',
  },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    customMessage ||
    'Hi Dipesh, I visited dipeshworks.in and would like to discuss a website project.';
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`;
}

export function buildMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${SITE_CONFIG.contact.email}${query ? `?${query}` : ''}`;
}
