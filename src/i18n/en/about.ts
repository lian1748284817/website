import { machiningFacts } from '@data/machiningFacts';

export const about = {
  eyebrow: 'About LIFAN',
  title: 'An OEM Manufacturer Focused on Precision Machining',
  intro: `${machiningFacts.companyNames.en} was established in ${machiningFacts.company.foundedYear}. Its core team brings more than 20 years of industry experience, providing drawing review, precision CNC machining, grinding, coordinated finishing, and quality inspection for domestic and international customers.`,
  proofTitle: 'Company Profile',
  proofPoints: [
    {
      label: 'Established',
      value: machiningFacts.company.foundedYear,
      description:
        'Based in Dongguan and serving domestic and international OEM customers.',
    },
    {
      label: 'Workshop',
      value: `Approx. ${machiningFacts.company.workshopAreaSquareMeters} m²`,
      description:
        'CNC, drilling/tapping, milling, grinding, and auxiliary processing equipment.',
    },
    {
      label: 'Team',
      value: `Approx. ${machiningFacts.company.employeeCount} people`,
      description:
        'Two-shift CNC production for prototypes, pilot runs, and volume orders.',
    },
    {
      label: 'Core-Team Experience',
      value: `${machiningFacts.company.teamExperienceYears} years`,
      description:
        'Long-term experience in demanding precision components and export-oriented delivery.',
    },
  ],
  positioningTitle: 'Company Positioning',
  positioningBody:
    'LIFAN is a drawing-driven precision machining company serving automation, drones, imaging equipment, robotics, medical equipment, automotive, and other precision-manufacturing applications. We combine equipment capacity, process review, and inspection records to deliver stable, reliable custom components.',
  confirmTitle: 'Service and Production Overview',
  confirmItems: [
    'Build-to-print machining and sample-based evaluation',
    'Single prototypes, pilot runs, and volume production',
    'Two-shift CNC production',
    'Chinese, English, and Japanese website and inquiry support',
  ],
  principlesTitle: 'Service Principles',
  principles: [
    {
      title: 'Start with the Drawing',
      description:
        'Confirm drawing revision, material, quantity, critical dimensions, finishing, and lead time before quotation.',
    },
    {
      title: 'Keep Quality Central',
      description:
        'Use first-piece, in-process, and final inspection, with dimensional or inspection records available by order.',
    },
    {
      title: 'Commit to Deliverable Dates',
      description:
        'Set an executable lead time based on material, process, capacity, and volume; normal orders are typically 7–15 days.',
    },
  ],
  workshopTitle: 'Factory and Production Overview',
  workshopIntro:
    'The approximately 1,000 m² workshop in Daojiao, Dongguan includes CNC machining, drilling/tapping, milling, grinding, surface-preparation, and inspection equipment.',
  workshopItems: [
    {
      title: 'Production Workshop',
      description: 'Approximately 1,000 m² with two-shift CNC production.',
    },
    {
      title: 'Machining Equipment',
      description:
        'Five model-850 CNC machines and eleven model-650 drilling/tapping machines.',
    },
    {
      title: 'Inspection and Quality',
      description:
        'Vision, height, roughness, hardness, and general precision measuring tools.',
    },
  ],
  flowTitle: 'Cooperation Process',
  flow: [
    'Send drawings, material, quantity, and finishing requirements',
    'Review tolerances, geometry, equipment fit, and inspection points',
    'Confirm process, quote, lead time, and quality-document needs',
    'Schedule prototype or volume production, inspection, and delivery',
  ],
  ctaTitle: 'Have a Drawing or Component Requirement?',
  ctaText: `Send ${machiningFacts.capabilities.drawingFormats.join(', ')} files to ${machiningFacts.contact.email}, together with material, quantity, finishing, and target lead time.`,
};
