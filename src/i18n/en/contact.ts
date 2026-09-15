import { drawingFormatLabel, machiningFacts } from '@data/machiningFacts';

export const contact = {
  eyebrow: 'Contact',
  title: 'Send Your Drawings for a Machining Assessment',
  intro:
    'Provide drawings, material, quantity, finishing, and target lead time. Our project engineer will review geometry, process, equipment fit, and inspection requirements.',
  sampleBadge: 'Email Inquiry / Online Upload Not Enabled',
  primary: [
    {
      label: 'Inquiry Email',
      value: machiningFacts.contact.email,
      note: `For ${drawingFormatLabel} drawings and inquiry packages`,
      href: `mailto:${machiningFacts.contact.email}`,
    },
    {
      label: 'Phone',
      value: machiningFacts.contact.phoneDisplay,
      note: 'For urgent requirements, lead-time questions, and communication planning',
      href: machiningFacts.contact.phoneHref,
    },
    {
      label: 'Contact',
      value: machiningFacts.contact.contactNames.en,
      note: `WeChat ID: ${machiningFacts.contact.wechatId}`,
      href: '',
    },
    {
      label: 'Business Hours',
      value: machiningFacts.contact.businessHours.en,
      note: `Factory area: ${machiningFacts.company.location.en}`,
      href: '',
    },
  ],
  quickTitle: 'Please Include When Possible',
  quickItems: [
    'Drawing file and revision',
    'Material grade',
    'Quantity / Volume',
    'Surface and post-processing',
    'Critical dimensions and quality needs',
    'Target lead time',
  ],
  formTitle: 'Inquiry Information Template',
  formNote: `Online drawing upload is not enabled. Send the information below and attachments to ${machiningFacts.contact.email} to avoid interrupted or missing uploads.`,
  fields: [
    'Name / Company',
    'Email / Phone',
    'Country or Region',
    'Requirement Details',
  ],
  uploadTitle: 'Accepted Drawing Formats',
  uploadText: drawingFormatLabel,
  channelsTitle: 'Contact Channels',
  channels: [
    {
      title: 'Customers in China',
      method: 'Phone / WeChat',
      detail: `Phone ${machiningFacts.contact.phoneDisplay}; WeChat ID ${machiningFacts.contact.wechatId}.`,
    },
    {
      title: 'International Customers',
      method: 'Email',
      detail: `Send drawing packages, RFQs, and project information to ${machiningFacts.contact.email}.`,
    },
    {
      title: 'Customers in Japan',
      method: 'Email / LINE',
      detail:
        'Send Japanese drawing notes by email or scan the LINE QR code below.',
    },
  ],
  wechatTitle: 'Contact Us on WeChat',
  wechatText:
    'Customers in China can scan the QR code with WeChat to get in touch. Please include your company, name, and inquiry project.',
  wechatQrAlt: 'LIFAN WeChat contact QR code',
  lineTitle: 'Contact Us on LINE',
  lineText:
    'International and Japanese customers can scan the QR code in LINE. Please include your company, name, and inquiry project in the first message.',
  lineQrAlt: 'LIFAN LINE contact QR code',
  processTitle: 'What Happens After We Receive Your Inquiry',
  process: [
    'Confirm drawing revision and needs',
    'Review material, process, and equipment',
    'Respond with quotation and lead time',
    'Confirm prototype or production schedule',
  ],
  ctaText: `Send your package to ${machiningFacts.contact.email}, or call ${machiningFacts.contact.phoneDisplay} during business hours.`,
  button: 'Send the Inquiry by Email',
};
