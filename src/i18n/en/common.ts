import { machiningFacts } from '@data/machiningFacts';

export const common = {
  siteName: `${machiningFacts.brand} Precision Machining`,
  title: `${machiningFacts.companyNames.en} | Precision CNC Machining`,
  description:
    'Dongguan Lifan specializes in precision CNC machining, milling, grinding, and custom metal-part OEM manufacturing for automation, drones, imaging, robotics, medical, and automotive applications.',
  nav: {
    home: 'Home',
    about: 'About',
    capabilities: 'Capabilities',
    equipment: 'Equipment',
    cases: 'Cases',
    quality: 'Quality',
    contact: 'Contact',
  },
  cta: {
    inquiry: 'Send Drawings for a Quote',
    capabilities: 'View Capabilities',
    contact: 'Contact Us',
    cases: 'View Cases',
  },
  pageIntro: {
    about:
      'Learn about LIFAN’s company profile, production scale, industries served, team experience, and cooperation process.',
    capabilities:
      'Explore CNC milling, 3-axis and 4-axis machining, grinding, drilling and tapping, materials, finishes, and production from prototypes to volume orders.',
    equipment:
      'Review the CNC, drilling and tapping, milling, grinding, auxiliary processing, and inspection equipment supporting production.',
    cases:
      'See anonymized stainless-steel fixture and camera-component cases organized by material, volume, machining challenge, and quality focus.',
    quality:
      'Control machining quality through drawing review, first-piece inspection, in-process sampling, and final inspection records.',
    contact:
      'Send drawings, material, quantity, finishing, and lead-time requirements for an engineering review.',
  },
  placeholders: {
    card: 'Approved factory and equipment photography will be added after disclosure review.',
    footerNote: 'Precision component machining and OEM manufacturing.',
    contactEmail: `Email: ${machiningFacts.contact.email}`,
    contactPhone: `Phone: ${machiningFacts.contact.phoneDisplay}`,
    contactAddress: `Factory area: ${machiningFacts.company.location.en}`,
  },
};
