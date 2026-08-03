export const SITE_NAME = 'SimplyTech';
export const SITE_TAGLINE = 'CLEAN • SMART • EFFECTIVE';
export const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://simplytech.com';

export const CONTACT = {
  person: 'Karthikeyan Paramasivam',
  company: 'SimplyTech',
  phone: '+91 86676 08772',
  phoneHref: 'tel:+918667608772',
  email: 'info@dreamcodetech.com',
  address: 'India',
};

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { name: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
  { name: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
];

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'IT Consultation', path: '/services/it-consultation' },
      { label: 'Website Development', path: '/services/website-development' },
      { label: 'Custom Software Development', path: '/services/custom-software-development' },
      { label: 'HRMS Implementation', path: '/services/hrms-implementation' },
      { label: 'ERP Implementation', path: '/services/erp-implementation' },
      { label: 'CRM Implementation', path: '/services/crm-implementation' },
      { label: 'Security Solutions', path: '/services/security-solutions' },
      { label: 'AI Solutions', path: '/services/ai-solutions' },
    ],
  },
  { label: 'Industries', path: '/industries' },
  { label: 'Case Studies', path: '/case-studies' },
  { label: 'Contact', path: '/contact' },
];

export const TRUST_LOGOS = [
  'Microsoft', 'Cisco', 'Dell', 'HP', 'Lenovo', 'AWS', 'Google', 'Zoho',
];

export const PROCESS_STEPS = [
  { step: 1, title: 'Discovery', description: 'We assess your business goals, challenges, and technology landscape.' },
  { step: 2, title: 'Strategy', description: 'We design a tailored roadmap aligned with your enterprise objectives.' },
  { step: 3, title: 'Planning', description: 'Detailed project plans, timelines, and resource allocation are defined.' },
  { step: 4, title: 'Design', description: 'UX/UI and architecture blueprints ensure scalable, user-centric solutions.' },
  { step: 5, title: 'Development', description: 'Agile delivery with transparent milestones and quality checkpoints.' },
  { step: 6, title: 'Deployment', description: 'Seamless rollout with minimal disruption to your operations.' },
  { step: 7, title: 'Support', description: 'Ongoing maintenance, optimization, and dedicated enterprise support.' },
];

export const COUNTERS = [
  { label: 'Projects Delivered', value: 250, suffix: '+' },
  { label: 'Enterprise Clients', value: 120, suffix: '+' },
  { label: 'Years of Experience', value: 12, suffix: '+' },
  { label: 'Support Requests Resolved', value: 98, suffix: '%' },
];

export const WHY_CHOOSE_US = [
  { title: 'Enterprise Expertise', description: 'Deep experience delivering mission-critical systems for large organizations.' },
  { title: 'End-to-End Delivery', description: 'From consultation to deployment and support — one trusted partner.' },
  { title: 'Certified Professionals', description: 'Skilled teams certified across leading enterprise platforms.' },
  { title: 'Security First', description: 'Robust security practices embedded in every solution we build.' },
  { title: 'Agile Methodology', description: 'Iterative delivery with transparency and measurable outcomes.' },
  { title: 'Scalable Architecture', description: 'Solutions designed to grow with your business demands.' },
  { title: 'Dedicated Support', description: 'Responsive enterprise support with clear SLAs.' },
  { title: 'Proven Track Record', description: 'Consistent delivery across healthcare, finance, manufacturing, and more.' },
];
