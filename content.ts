export const SERVICE_OPTIONS = [
  'Website development',
  'E-commerce or digital storefront',
  'Business automation',
  'Website maintenance',
  'Other',
] as const;

// Keep these ranges in sync with BUDGETS in apps-script/Code.gs.
export const BUDGET_OPTIONS = [
  'Under ₦500,000',
  '₦500,000 – ₦1,500,000',
  '₦1,500,000 – ₦5,000,000',
  'Above ₦5,000,000',
  'Not sure yet',
] as const;

export const services = [
  {
    id: 'veris-web',
    label: 'VERIS WEB',
    headline: 'A digital presence built properly',
    description:
      'Professional business websites, landing pages, digital storefronts and custom web experiences.',
    points: ['Business websites', 'Landing pages', 'Digital storefronts', 'Custom web experiences'],
  },
  {
    id: 'veris-systems',
    label: 'VERIS SYSTEMS',
    headline: 'Operations that run themselves',
    description:
      'Business automation, enquiry workflows, customer follow-ups and operational systems.',
    points: ['Business automation', 'Enquiry workflows', 'Customer follow-ups', 'Operational systems'],
  },
  {
    id: 'veris-care',
    label: 'VERIS CARE',
    headline: 'Support that keeps you moving',
    description:
      'Website maintenance, updates, technical support and ongoing assistance.',
    points: ['Website maintenance', 'Updates', 'Technical support', 'Ongoing assistance'],
  },
] as const;

export const processSteps = [
  { number: '01', title: 'DISCOVER', text: 'Understand the business and its needs.' },
  { number: '02', title: 'STRATEGISE', text: 'Define the right digital solution.' },
  { number: '03', title: 'DESIGN', text: 'Create the experience and visual direction.' },
  { number: '04', title: 'DEVELOP', text: 'Build and test the solution.' },
  { number: '05', title: 'DELIVER', text: 'Launch and provide agreed support.' },
] as const;

export const aboutText = {
  headline: 'WE BELIEVE EVERY AMBITIOUS BUSINESS DESERVES A STRONG DIGITAL FOUNDATION.',
  body: 'VERIS combines thoughtful design and practical technology to help businesses improve how they present themselves and how they operate. We keep our work professional, clear and built to last.',
} as const;
