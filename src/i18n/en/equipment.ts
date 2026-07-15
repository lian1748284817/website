import { machiningFacts } from '@data/machiningFacts';

export const equipment = {
  eyebrow: 'Equipment',
  title:
    'Production Equipment Supporting Precision Machining and Repeat Delivery',
  intro: `The core setup includes ${machiningFacts.equipment.cnc850Count} model-850 CNC machines and ${machiningFacts.equipment.drillTap650Count} model-650 drilling/tapping machines, supported by milling, grinding, sandblasting, cleaning, brushing, laser marking, and inspection tools.`,
  summaryTitle: 'Equipment and Production Overview',
  summaryItems: [
    {
      label: 'Core CNC Setup',
      value: `${machiningFacts.equipment.confirmedCncMillingEquipmentCount} machines`,
      description:
        'A combination of model-850 CNC and model-650 drilling/tapping equipment.',
    },
    {
      label: 'Production Organization',
      value: 'Two CNC shifts',
      description: `A team of about ${machiningFacts.company.employeeCount} supporting prototypes, pilot runs, and volume schedules.`,
    },
    {
      label: 'Regular Processes',
      value: 'Milling / Drilling / Grinding',
      description:
        'Multi-face features, hole patterns, threads, mating faces, and precision fixtures.',
    },
    {
      label: 'Inspection Support',
      value: 'Vision / Height / Roughness',
      description:
        'Supported by calipers, micrometers, thread gauges, pin gauges, and gauge blocks.',
    },
  ],
  categoriesTitle: 'Main Equipment List',
  categoriesIntro:
    'The list below uses equipment quantities that are explicit and non-conflicting in the supplied information. Brands, full models, travels, spindle details, and factory photography remain to be added after verification.',
  parameterTitle: 'Equipment and Production Configuration',
  parameters: [
    `${machiningFacts.equipment.cnc850Count} model-850 CNC machines`,
    `${machiningFacts.equipment.drillTap650Count} model-650 drilling/tapping machines`,
    `${machiningFacts.equipment.conventionalMillingCount} conventional milling machines`,
    `${machiningFacts.equipment.grindingCount} grinding machines`,
    `${machiningFacts.equipment.conventionalLathe6140Count} model-6140 conventional lathe`,
    'Two-shift CNC production',
    `Milling dimensions evaluated up to approximately ${machiningFacts.capabilities.millingReferenceMillimeters} mm`,
    '3-axis and 4-axis process evaluation',
  ],
  inspectionTitle: 'Inspection Equipment and Quality Support',
  inspectionIntro:
    'Inspection resources cover dimensions, hole positions, geometric relationships, roughness, hardness, and threads. Methods and reporting scope are agreed for each drawing and order.',
  inspectionItems: [
    `${machiningFacts.equipment.visionMeasuringCount} vision measuring machines for contours, hole positions, and magnified detail checks`,
    'Height instruments, height gauges, and surface-plate tools for height, flatness, and position checks',
    'Roughness tester and hardness tester for surface and material-state checks',
    'Mitutoyo calipers and micrometers plus thread, pin, plug, block, and go/no-go gauges',
  ],
  photoTitle: 'Equipment and Shop-Floor Information',
  photoIntro:
    'Content is organized around the actual equipment categories. Approved shop-floor images can replace the current visuals without changing the page structure.',
  photoItems: [
    {
      title: 'Model-850 CNC Machines',
      description: `${machiningFacts.equipment.cnc850Count} machines for precision milling, multi-face work, and complex components.`,
    },
    {
      title: 'Model-650 Drilling/Tapping Machines',
      description: `${machiningFacts.equipment.drillTap650Count} machines for hole patterns, threads, and batch production.`,
    },
    {
      title: 'Milling and Grinding Equipment',
      description: `${machiningFacts.equipment.conventionalMillingCount} conventional mills and ${machiningFacts.equipment.grindingCount} grinding machines.`,
    },
    {
      title: 'Vision and Height Inspection',
      description: `${machiningFacts.equipment.visionMeasuringCount} vision systems, height instruments, and multiple precision gauges.`,
    },
    {
      title: 'Auxiliary Processing',
      description:
        'Drilling, laser marking, sandblasting, ultrasonic cleaning, and brushing equipment.',
    },
    {
      title: 'Production Workshop',
      description: `An approximately ${machiningFacts.company.workshopAreaSquareMeters} m² workshop operating two CNC shifts.`,
    },
  ],
  confirmTitle: 'Equipment Information Notes',
  confirmItems: [
    'Published quantities use explicit, non-conflicting supplied data',
    'Brands, full models, travels, and spindle details require machine-level verification',
    'Machining capability remains subject to drawing, process, and workholding review',
    'Inspection tools are selected for critical dimensions and order requirements',
    'Photography is reviewed for customer drawings and sensitive information before publication',
  ],
  ctaTitle: 'Equipment Becomes a Machining Plan Only After Drawing Review',
  ctaText:
    'Engineering reviews equipment fit, workholding, process sequence, inspection points, and delivery planning from your drawing.',
  equipmentPreview: [
    {
      category: 'CNC Machining',
      name: 'Model-850 CNC Machines',
      quantity: `${machiningFacts.equipment.cnc850Count} units`,
      purpose:
        'Precision milling, multi-face work, cavities, hole patterns, and fixtures.',
    },
    {
      category: 'CNC Drilling and Tapping',
      name: 'Model-650 Drilling/Tapping Machines',
      quantity: `${machiningFacts.equipment.drillTap650Count} units`,
      purpose:
        'Efficient drilling, tapping, and repeat production for batch components.',
    },
    {
      category: 'Conventional Processing',
      name: 'Milling and Grinding Equipment',
      quantity: '9 units',
      purpose:
        'General milling, flat surfaces, mating faces, and improved surface finish.',
    },
    {
      category: 'Auxiliary Processing',
      name: 'Drilling, Marking, Blasting, Cleaning, and Brushing',
      quantity: '1 each',
      purpose:
        'Part marking, surface preparation, cleaning, and appearance finishing.',
    },
    {
      category: 'Inspection',
      name: 'Vision and Height Measurement',
      quantity: 'Multiple types',
      purpose:
        'Contour, hole-position, height, flatness, and positional checks.',
    },
    {
      category: 'Precision Measuring Tools',
      name: 'Calipers, Micrometers, and Gauges',
      quantity: 'Multiple sets',
      purpose: 'General dimensions, threads, hole sizes, and fits.',
    },
  ],
};
