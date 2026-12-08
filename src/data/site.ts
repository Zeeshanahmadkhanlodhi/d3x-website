/**
 * Facts and links used across the site.
 * Every fact here comes from Zeeshan's LinkedIn extract or the live portfolio text.
 * Anything not yet supplied is listed in PLACEHOLDERS and rendered as a visible, labelled placeholder.
 */
export const SITE = {
  name: 'D3X',
  legalHint: 'D3X (DthreeX)',
  tagline: 'Two paths. One release.',
  description:
    'D3X is a technical studio in Newcastle upon Tyne. IT, ML, AI engineering and product building on the Build path; marketing and user acquisition on the Grow path; both meet in end-to-end deployment.',
  location: 'Newcastle upon Tyne',
  country: 'UK',
  year: 2026,
};

export const FOUNDER = {
  name: 'Zeeshan Ahmad',
  role: 'Founder & CTO, D3X',
  current: 'Chief Software Engineer at AdventEHR',
  based: 'Newcastle upon Tyne, UK',
  experience: '6+ years',
  linkedin: 'https://www.linkedin.com/in/zeeshanahmad001/',
  linkedinHandle: 'zeeshanahmad001',
  github: 'https://github.com/Zeeshanahmadkhanlodhi',
  githubHandle: 'Zeeshanahmadkhanlodhi',
  doi: 'https://doi.org/10.1109/HOLM56222.2024.10768556',
};

/** Source tags shown next to facts. */
export type Src = 'CV' | 'Site' | 'LinkedIn' | 'Repo' | 'DOI' | 'Play';

/** Every placeholder still waiting on Zeeshan. Rendered on pages and listed in the README. */
export const PLACEHOLDERS = {
  calendar: 'scheduling link / calendar URL',
  email: 'studio email',
  scopeMarketing: 'scope for 05 Marketing (graphic & photo design)',
  scopeAcquisition: 'scope for 06 User acquisition (lead generation)',
  terms: 'engagement scope & pricing',
  emrDetails: 'case study details pending from Zeeshan',
  emrPermission: 'publication permission from AdventEHR',
  emrBrief: 'dates · brief',
  emrOutcome: 'outcome figures, published only when AdventEHR approves',
  emrScreens: 'EMR screenshots, de-identified, approved by AdventEHR',
  emrArchitecture: 'architecture cleared for publication (replaces any illustrative diagram)',
  emrStack: 'components & stack withheld until AdventEHR approves',
  clientCase: 'client case study · name, problem, architecture, outcome, approved by the client',
  portrait: 'professional portrait of Zeeshan',
  photography: 'real photography shoot (all images are stand-ins)',
} as const;

export const NAV = [
  { label: 'Build', href: '/#build' },
  { label: 'Grow', href: '/#grow' },
  { label: 'Deployment', href: '/services/end-to-end-deployment/' },
  { label: 'Work', href: '/work/' },
  { label: 'Process', href: '/#process' },
  { label: 'Founder', href: '/founder/' },
];

export const PROCESS = [
  { k: '01', t: 'Discovery', d: 'A scoping call: the business, the users and what success looks like.' },
  { k: '02', t: 'Requirements', d: 'Requirements analysis, written down and agreed before code.' },
  { k: '03', t: 'Design', d: 'System design for performance and reliability, plus the interface.' },
  { k: '04', t: 'Build', d: 'Agile sprints, a working version early and a demo every week.' },
  { k: '05', t: 'Test', d: 'Automated testing in CI, plus checks on real devices.' },
  { k: '06', t: 'Deploy', d: 'CI/CD with Jenkins and Docker; hosting and domains handled.' },
  { k: '07', t: 'Support', d: 'Fixes, monitoring and the next release, or a documented handover.' },
];
export const PROCESS_SOURCE =
  'Sources: CV (requirements to documentation; hosting, domains, deployment; Jenkins and Docker CI/CD; automated testing) · old site (scoping call, first working version, weekly demo, handover)';

export const STACK: [string, string][] = [
  ['frontend', 'React · Next.js · TypeScript · Tailwind CSS · Flutter · React Native'],
  ['backend', 'Node.js · Laravel · Symfony · Django · PHP · Python'],
  ['ai / ml', 'LLMs · RAG · deep learning · NLP · AI/ML integration'],
  ['data', 'MySQL · SQL Server · SQLite · Firebase'],
  ['cloud/ops', 'AWS · Azure · GCP · Kubernetes · Docker · Jenkins · serverless'],
  ['process', 'Agile · Scrum · CI/CD · automated testing'],
];
