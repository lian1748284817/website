import { drawingFormatLabel, machiningFacts } from '@data/machiningFacts';

export const capabilities = {
  eyebrow: 'Machining Capabilities',
  title:
    'From Drawing Review to Precision Machining, Prototypes to Volume Production',
  intro: `LIFAN provides CNC milling, 3-axis and 4-axis machining, grinding, drilling and tapping, plus coordinated finishing. Typical lead time is ${machiningFacts.capabilities.normalLeadTimeDays} days, subject to material, geometry, volume, and quality requirements.`,
  overviewTitle: 'Capability Overview',
  overviewIntro: `We support build-to-print work and sample-based evaluation. Orders can start from ${machiningFacts.capabilities.minimumOrderQuantity} piece and extend to pilot runs and 10,000+ piece production programs.`,
  processTitle: 'Main Processes',
  processNote: `Milling dimensions are typically evaluated within ${machiningFacts.capabilities.millingReferenceMillimeters} mm, with stable tolerances referenced at ${machiningFacts.capabilities.stableToleranceMillimeters} mm. Final capability depends on material, geometry, workholding, dimension distribution, and inspection method.`,
  reviewTitle: 'Quotation and Drawing Review',
  reviewItems: [
    'Material grade, order quantity, application, and requested lead time',
    'Critical dimensions, tolerances, geometric requirements, mating faces, and cosmetic surfaces',
    'Surface finishing, heat treatment, cleaning, packaging, and identification',
    `Accepted drawing formats include ${drawingFormatLabel}; contact engineering for other formats`,
  ],
  materialTitle: 'Materials and Finishing',
  materialIntro:
    'These are the regularly machined materials and coordinated finishing services confirmed in the supplied information. Grade, color, thickness, hardness, and appearance requirements should be reviewed with the drawing.',
  materialGroups: [
    {
      title: 'Aluminum',
      items: ['6061', '7075', 'Anodizing', 'Sandblasting / Brushing'],
    },
    {
      title: 'Stainless Steel',
      items: ['304', '316', 'Passivation', 'Polishing'],
    },
    {
      title: 'Coordinated Post-Processing',
      items: [
        'Plating',
        'Black Oxide / Oxidation',
        'Heat Treatment',
        'Painting / Powder Coating',
      ],
    },
    {
      title: 'Other Materials',
      items: ['SKD11', 'DC53', '45# Steel', '440C, etc.'],
    },
  ],
  productionTitle: 'Production Modes and Public Parameters',
  productionModes: [
    {
      title: 'Prototype and One-Off Machining',
      description: `Orders can start from ${machiningFacts.capabilities.minimumOrderQuantity} piece for fit checks, assembly validation, replacement parts, and new-product trials.`,
    },
    {
      title: 'Pilot and Small-Batch Production',
      description:
        'Programs such as 50, 100, and 1,000 pieces are evaluated with drawing control, first-piece approval, and in-process consistency checks.',
    },
    {
      title: 'Volume Production',
      description:
        '10,000+ piece programs can be evaluated using capacity planning, first-piece confirmation, in-process sampling, and final inspection.',
    },
    {
      title: 'Tolerance and Surface Finish',
      description: `Stable tolerance can be referenced at ${machiningFacts.capabilities.stableToleranceMillimeters} mm. CNC finish can be referenced at Ra ${machiningFacts.capabilities.cncRoughnessRa}, with grinding evaluated at Ra ${machiningFacts.capabilities.grindingRoughnessRaRange}.`,
    },
  ],
  boundaryTitle: 'Capability Notes',
  boundaryItems: [
    'Tolerance and roughness depend on material, geometry, and inspection conditions',
    'Maximum size is an evaluation reference, not a guarantee in every axis',
    'Finishing depends on process, color, coating thickness, and cosmetic standards',
    'Lead time depends on material, volume, process sequence, and capacity',
    'Customer names, drawings, dimensions, and proprietary structures remain confidential',
  ],
  ctaTitle: 'A Drawing Enables a More Accurate Machining Assessment',
  ctaText:
    'Provide material, quantity, drawings, finishing, and target lead time. Engineering will review process, equipment fit, inspection points, and delivery planning.',
  capabilities: [
    {
      title: 'CNC Milling',
      description:
        'For plates, housings, brackets, fixtures, cavities, and multi-hole components.',
    },
    {
      title: '3-Axis / 4-Axis Machining',
      description:
        'For multi-face features, angled holes, contours, and complex geometry.',
    },
    {
      title: 'Precision Grinding',
      description:
        'For flat surfaces, mating faces, and improved surface-quality requirements.',
    },
    {
      title: 'Drilling / Tapping',
      description:
        'Efficient production of hole patterns, threads, and repeat components.',
    },
    {
      title: 'Build-to-Print / Sample-Based Work',
      description:
        'Evaluation of material, geometry, process, and inspection from drawings or samples.',
    },
    {
      title: 'Prototype to Volume Production',
      description:
        'Single parts, pilot batches, and 10,000+ piece program evaluation.',
    },
  ],
  capabilityCards: [
    {
      title: 'CNC Milling',
      description: `Model-850 CNC capacity supports milling dimensions evaluated within ${machiningFacts.capabilities.millingReferenceMillimeters} mm for multi-face, cavity, hole-pattern, and fixture work.`,
    },
    {
      title: '3-Axis and 4-Axis Machining',
      description:
        'Three-axis and four-axis process planning reduces accumulated error from repeated positioning on complex parts.',
    },
    {
      title: 'Precision Grinding',
      description: `${machiningFacts.equipment.grindingCount} grinding machines support surface finish evaluated from Ra ${machiningFacts.capabilities.grindingRoughnessRaRange}.`,
    },
    {
      title: 'Drilling and Tapping',
      description: `${machiningFacts.equipment.drillTap650Count} model-650 machines support efficient hole, thread, and batch-component production.`,
    },
    {
      title: 'Surface Treatment',
      description:
        'Sandblasting, brushing, ultrasonic cleaning, and laser marking are available alongside coordinated finishing.',
    },
    {
      title: 'Flexible Production',
      description:
        'Single prototypes, pilot runs, and volume production begin with controlled drawing revisions and first-piece approval.',
    },
  ],
};
