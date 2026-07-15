export const quality = {
  eyebrow: 'Quality Control',
  title: 'Quality Control from Drawing Review Through Pre-Shipment Inspection',
  intro:
    'Our workflow covers drawing review, first-piece inspection, in-process sampling, and final inspection, with first-piece, in-process, outgoing, and dimensional records available by order.',
  sampleBadge: 'Company Quality Process',
  heroPoints: [
    'Confirm drawing requirements',
    'Approve the first piece',
    'Sample by process risk',
    'Inspect before shipment',
  ],
  metrics: [
    {
      label: 'Quality Input',
      value: 'Drawing + Material + Critical Dimensions',
      note: 'Confirm machining and inspection requirements before production',
    },
    {
      label: 'Process Control',
      value: 'First Piece + Sampling + Final Inspection',
      note: 'Set inspection priorities from volume, geometry, and critical dimensions',
    },
    {
      label: 'Quality Records',
      value: 'First Piece / Process / Outgoing / Dimensions',
      note: 'Reporting scope is agreed with the order and customer requirements',
    },
  ],
  workflowTitle: 'Quality-Control Workflow',
  workflowIntro:
    'Each order starts from a controlled drawing revision and agreed quality requirements, then proceeds through first-piece approval, in-process monitoring, and final release.',
  workflow: [
    {
      step: '01',
      title: 'Drawing and Requirement Review',
      description:
        'Confirm drawing revision, material grade, quantity, critical dimensions, tolerances, finishing, cosmetic surfaces, and packaging.',
    },
    {
      step: '02',
      title: 'First-Piece Inspection',
      description:
        'Inspect critical dimensions, hole positions, working surfaces, and appearance before continuing production.',
    },
    {
      step: '03',
      title: 'In-Process Sampling',
      description:
        'Monitor tool wear, dimensional drift, burrs, scratches, and workholding stability during batch production.',
    },
    {
      step: '04',
      title: 'Final Inspection',
      description:
        'Check dimensions, appearance, quantity, identification, and packaging, then prepare agreed inspection or dimensional records.',
    },
  ],
  gateTitle: 'Three Quality Gates',
  gateIntro:
    'Pre-production, in-process, and pre-shipment gates separately control drawing interpretation, batch stability, and delivery condition.',
  gates: [
    {
      title: 'Before Production',
      subtitle: 'Confirm the machining direction',
      items: [
        'Drawing revision',
        'Material and quantity',
        'Critical dimensions',
        'Finishing and packaging',
      ],
    },
    {
      title: 'During Production',
      subtitle: 'Control batch variation',
      items: [
        'First-piece result',
        'Sampling records',
        'Tool condition',
        'Burrs and appearance',
      ],
    },
    {
      title: 'Before Shipment',
      subtitle: 'Confirm delivery condition',
      items: [
        'Final dimensions',
        'Appearance',
        'Quantity and labels',
        'Packaging protection',
      ],
    },
  ],
  inspectionTitle: 'Inspection Equipment and Tools',
  inspectionIntro:
    'Vision, height, roughness, hardness, and general precision tools are selected according to component features.',
  inspections: [
    {
      title: 'Dimensions and Hole Positions',
      tools: 'Vision measuring machine, height instrument, height gauge',
      focus:
        'Contours, hole spacing, position, height, and critical working surfaces',
    },
    {
      title: 'General Precision Measurement',
      tools: 'Mitutoyo calipers and micrometers',
      focus: 'Overall dimensions, thickness, steps, diameters, and fits',
    },
    {
      title: 'Surface and Hardness',
      tools: 'Roughness tester and hardness tester',
      focus: 'Surface roughness and material hardness condition',
    },
    {
      title: 'Holes and Threads',
      tools: 'Pin, plug, thread, go/no-go, and gauge blocks',
      focus: 'Hole size, threads, go/no-go results, and fit relationships',
    },
  ],
  riskTitle: 'Set Inspection Priorities from Drawing Risk',
  riskIntro:
    'Critical, important, and general characteristics receive different attention. Actual inspection frequency depends on geometry, volume, and customer requirements.',
  risks: [
    {
      level: 'A',
      title: 'Critical Characteristics',
      description:
        'Dimensions affecting function, assembly, or explicitly identified by the customer receive first-piece and process focus.',
    },
    {
      level: 'B',
      title: 'Important Characteristics',
      description:
        'Dimensions affecting location, appearance, or downstream operations are sampled by volume and process risk.',
    },
    {
      level: 'C',
      title: 'General Items',
      description:
        'General shape, quantity, identification, and appearance are confirmed during final inspection.',
    },
  ],
  documentsTitle: 'Available Quality Documents',
  documentsIntro:
    'Quality documents are provided according to order size, drawing requirements, and customer agreement; formats are confirmed at quotation or order placement.',
  documents: [
    'First-piece inspection record',
    'In-process sampling record',
    'Outgoing inspection record',
    'Material certificate',
    'Dimensional report',
    'Packaging and quantity confirmation',
  ],
  ctaTitle: 'Include Quality Requirements with Your Inquiry',
  ctaText:
    'When sending a drawing, identify critical dimensions, assembly relationships, cosmetic surfaces, finishing, and any required inspection report.',
};
