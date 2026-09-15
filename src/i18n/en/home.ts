import { machiningFacts } from '@data/machiningFacts';

export const home = {
  heroTitle: 'Precision CNC Machining and Custom Metal-Part OEM Manufacturing',
  heroSubtitle:
    'From drawing review, precision machining, and surface treatment to quality inspection, we deliver stable and efficient precision parts machining services for Fortune 500 companies in automation, drones, imaging, robotics, medical, and automotive fields.',
  capabilitiesTitle: 'Machining Capabilities',
  equipmentTitle: 'Equipment and Production Setup',
  casesTitle: 'Representative Machining Cases',
  qualityTitle: 'A Clear, Executable Quality Process',
  contactTitle: 'Send Your Drawings, Material, and Quantity for Review',
  advantages: [
    `${machiningFacts.equipment.confirmedCncMillingEquipmentCount} model-850 CNC and model-650 drilling/tapping machines`,
    '3-axis, 4-axis, grinding, drilling, and tapping capabilities',
    'Drawing review, first-piece, in-process, and final inspection',
    `A team of about ${machiningFacts.company.employeeCount}, supporting prototypes through volume production`,
  ],
  capabilityCards: [
    {
      title: 'CNC Milling',
      description:
        'For plates, housings, brackets, fixtures, and complex cavities, with milling dimensions evaluated within 800 × 500 mm.',
    },
    {
      title: '3-Axis and 4-Axis Machining',
      description:
        'For multi-face features, hole patterns, contours, and complex geometry with fewer repeat setups.',
    },
    {
      title: 'Precision Grinding',
      description:
        'Grinding capacity for flat surfaces, mating faces, and components requiring improved surface quality.',
    },
    {
      title: 'Drilling and Tapping',
      description:
        'Model-650 drilling and tapping machines support stable hole and thread production at batch scale.',
    },
    {
      title: 'Materials and Finishing',
      description:
        'Regular work includes 6061 and 7075 aluminum plus 304 and 316 stainless steel, with coordinated finishing services.',
    },
    {
      title: 'Prototype to Volume Production',
      description: `Orders can start from ${machiningFacts.capabilities.minimumOrderQuantity} piece, with pilot runs and 10,000+ piece programs evaluated by project.`,
    },
  ],
  equipmentPreview: [
    {
      category: 'CNC Machining',
      name: 'Model-850 CNC Machines',
      quantity: `${machiningFacts.equipment.cnc850Count} units`,
      purpose:
        'Precision milling, multi-face machining, cavities, hole patterns, and fixtures.',
    },
    {
      category: 'CNC Drilling and Tapping',
      name: 'Model-650 Drilling/Tapping Machines',
      quantity: `${machiningFacts.equipment.drillTap650Count} units`,
      purpose:
        'Efficient drilling, tapping, and repeat production for batch components.',
    },
    {
      category: 'Inspection',
      name: 'Vision, Height, and Precision Measuring Tools',
      quantity: 'Multiple types',
      purpose:
        'Dimensional, positional, surface-roughness, hardness, and thread checks.',
    },
  ],
  casePreview: [
    {
      title: 'SUS420 Precision Camera Component',
      industry: 'Imaging Equipment',
      material: 'SUS420',
      process: 'CNC Machining + Grinding',
      feature:
        'Small radii, edge integrity, and repeatability across production batches.',
    },
    {
      title: 'Consumer-Camera Precision Fixture',
      industry: 'Consumer Electronics',
      material: 'Stainless Steel',
      process: 'Precision CNC Machining',
      feature:
        'Micro-burr control, contact surfaces, and magnified visual checks.',
    },
    {
      title: 'SUS304 Non-Magnetic Precision Fixture',
      industry: 'Precision Assembly',
      material: 'SUS304',
      process: 'CNC Machining + Precision Grinding',
      feature: 'Parallelism, flatness, and stable working surfaces.',
    },
  ],
  qualityWorkflow: [
    {
      step: '01',
      title: 'Drawing Review',
      description:
        'Confirm revision, material, quantity, critical dimensions, and finishing requirements.',
    },
    {
      step: '02',
      title: 'First-Piece Inspection',
      description:
        'Inspect critical dimensions and appearance before continuing production.',
    },
    {
      step: '03',
      title: 'In-Process Sampling',
      description:
        'Monitor dimensional drift, tool condition, burrs, and surface damage during production.',
    },
    {
      step: '04',
      title: 'Final Inspection',
      description:
        'Check dimensions, appearance, quantity, and packaging before shipment.',
    },
  ],
};
