import type { Src } from './site';

export type PathKey = 'build' | 'grow' | 'both';
export type ImageKey = 'ai' | 'deploy' | 'grow' | 'product' | 'hero';

export interface Capability { title: string; body: string; stack: string; src?: Src; scopePending?: boolean }
export interface Principle { title: string; body: string }
export interface Proof { kicker: string; title: string; body: string; src: Src }

export interface Service {
  slug: string;
  num: string;
  name: string;
  /** Headline split into lines for the masked rise. */
  titleLines: string[];
  path: PathKey;
  image: ImageKey;
  imagePosition?: string;
  lead: string;
  /** One line for the home index. */
  index: string;
  /** Shorter line for the Build / Grow split list. */
  short: string;
  scopePending?: boolean;
  worksWith: string[];
  capsHeading: string;
  capsIntro: string;
  caps: Capability[];
  principles: Principle[];
  principlesNote: string;
  diagram?: 'rag';
  stepsHeading: string[];
  stepsIntro: string;
  steps: string[];
  proofHeading: string[];
  proofIntro: string;
  proof: Proof[];
  ctaText: string;
  description: string;
}

export const PATHS: Record<PathKey, { label: string; colorVar: string }> = {
  build: { label: 'Build', colorVar: 'var(--signal)' },
  grow: { label: 'Grow', colorVar: 'var(--brass)' },
  both: { label: 'Both', colorVar: 'var(--pearl)' },
};

export const STEP_NAMES = ['Discovery', 'Requirements', 'Design', 'Build', 'Test', 'Deploy', 'Support'];

/* Principles drawn from Zeeshan's own words (old site / CV). Reused across services. */
const P = {
  minutes: { title: 'Minutes back,\nor it doesn’t ship.', body: 'Every feature faces one test: does it give the user minutes back, or take minutes away?' },
  oneApi: { title: 'One API.\nOne login.', body: 'Web and mobile are planned together from the start, so nothing is built twice.' },
  notDoing: { title: 'The “not doing”\nlist, written.', body: 'A prototype dies from too many yeses. Scope is written down and shared with the whole team.' },
  handover: { title: 'Run by your\nteam, too.', body: 'Documentation and a walkthrough come with the work, so your team can run it.' },
  agreed: { title: 'Agreed\nbefore code.', body: 'Requirements are analysed, written down and agreed before anything is built.' },
  sameTeam: { title: 'Same team,\nend to end.', body: 'The people who wrote the code run the release, the hosting and the support.' },
  measured: { title: 'Measured against\nwhat was built.', body: 'Growth work shares the product’s backlog and analytics, so campaigns point at features that exist.' },
  oneCalendar: { title: 'One backlog.\nOne calendar.', body: 'Build and Grow share one release calendar. Nothing gets lost between two agencies.' },
};

const SITE_NOTE = 'Principles taken from Zeeshan’s own words on his site and CV.';

export const SERVICES: Service[] = [
  {
    slug: 'it',
    num: '01',
    name: 'IT',
    titleLines: ['IT'],
    path: 'build',
    image: 'deploy',
    lead: 'Cloud, hosting, domains and infrastructure, set up properly and kept running. The ground every product stands on.',
    index: 'Cloud (AWS, Azure, GCP), hosting, domains, Kubernetes, Docker',
    short: 'Cloud, hosting, domains, infrastructure',
    worksWith: ['product-building', 'end-to-end-deployment'],
    capsHeading: 'Four kinds of IT work.',
    capsIntro: 'Infrastructure chosen per project, never by default, and written down so it can be handed over.',
    caps: [
      { title: 'Cloud setup', body: 'Accounts, environments and services on the cloud that fits the product and the budget.', stack: 'AWS · Azure · GCP', src: 'CV' },
      { title: 'Hosting & domains', body: 'Hosting, domains and DNS managed in one place, with deployment issues resolved by the same team.', stack: 'hosting · domains · DNS', src: 'LinkedIn' },
      { title: 'Containers', body: 'Applications packaged so they run the same on a laptop, in CI and in production.', stack: 'Docker · Kubernetes', src: 'CV' },
      { title: 'Pipelines', body: 'Build, test and release pipelines so a change reaches production the same way every time.', stack: 'Jenkins · CI/CD · serverless', src: 'CV' },
    ],
    principles: [P.agreed, P.sameTeam, P.handover],
    principlesNote: SITE_NOTE,
    stepsHeading: ['Requirements', 'to production.'],
    stepsIntro: 'The same seven steps as every D3X project. No fixed timelines are promised before scoping.',
    steps: [
      'What runs today, who depends on it and what it costs.',
      'Uptime, security and access needs, written down and agreed.',
      'The target setup: cloud, network, environments and backups.',
      'Infrastructure set up in small steps, each one demoed.',
      'Failover, restore and deployment checks before anything moves.',
      'Cut-over planned around your users, through 07 End-to-end deployment.',
      'Monitoring, fixes and updates, or a documented handover.',
    ],
    proofHeading: ['Grounded in', 'running systems.'],
    proofIntro: 'Sourced items only. Client IT case studies will appear here once they’re cleared for publication.',
    proof: [
      { kicker: 'Operations · Elite Office Corps', title: 'Hosting, domains and deployment', body: 'Managed the company’s hosting and domains and resolved deployment issues across its applications.', src: 'LinkedIn' },
      { kicker: 'Healthcare · Kulsum International Hospital', title: 'Hospital management modules', body: 'ASP.NET modules for accounting, OPD and inventory.', src: 'CV' },
      { kicker: 'Stack · 6+ years', title: 'Cloud and operations', body: 'AWS, Azure, GCP, Kubernetes, Docker, Jenkins and serverless, used in production.', src: 'CV' },
    ],
    ctaText: 'Tell us what you run today and what keeps breaking. We’ll tell you plainly what we’d change first.',
    description: 'IT from D3X: cloud on AWS, Azure or GCP, hosting, domains, containers and CI/CD pipelines, set up properly and kept running.',
  },
  {
    slug: 'ml',
    num: '02',
    name: 'ML',
    titleLines: ['ML'],
    path: 'build',
    image: 'ai',
    imagePosition: '30% 50%',
    lead: 'Machine learning models, data pipelines and evaluation, built on your data and measured honestly before they reach users.',
    index: 'Machine learning models, data pipelines and evaluation',
    short: 'Models, data pipelines, evaluation',
    worksWith: ['ai-engineering', 'product-building'],
    capsHeading: 'Four kinds of ML work.',
    capsIntro: 'Models built for a measurable job inside your product, not for a slide.',
    caps: [
      { title: 'Models', body: 'Classification, prediction and deep learning models trained for one clear task.', stack: 'Python · deep learning' },
      { title: 'Data pipelines', body: 'Data collected, cleaned and versioned so a model can be retrained without guesswork.', stack: 'Python · SQL · MySQL · SQL Server' },
      { title: 'Evaluation', body: 'Test sets built from real examples, so everyone can see how well a model actually performs.', stack: 'evaluation sets · CI' },
      { title: 'Language & text', body: 'NLP for sorting, tagging and extracting information from text.', stack: 'NLP · AI/ML integration', src: 'CV' },
    ],
    principles: [P.minutes, P.agreed, P.handover],
    principlesNote: SITE_NOTE,
    stepsHeading: ['Data', 'to production.'],
    stepsIntro: 'The same seven steps as every D3X project, with evaluation built into Test. No fixed timelines are promised before scoping.',
    steps: [
      'The decision the model supports, and whether ML is the right tool at all.',
      'The data available, the metric that matters and what failure looks like.',
      'Features, model choice and how predictions reach the product.',
      'A baseline first, then better models, demoed against real examples.',
      'Evaluation on held-out data, plus automated tests in CI.',
      'Into your product through 07 End-to-end deployment.',
      'Monitoring for drift, retraining and reporting over time.',
    ],
    proofHeading: ['Grounded in', 'study and research.'],
    proofIntro: 'Sourced items only. Client ML case studies will appear here once they’re cleared for publication.',
    proof: [
      { kicker: 'Education', title: 'MSc Artificial Intelligence & Data Science', body: 'University of Hull, 2024–25. Majors: deep learning, machine learning, data science, NLP.', src: 'CV' },
      { kicker: 'Research · IEEE HOLM 2024', title: 'Variational quantum neural network for electric contact phenomena', body: 'Co-author. DOI 10.1109/HOLM56222.2024.10768556', src: 'DOI' },
      { kicker: 'Certification · Google', title: 'Google Advanced Data Analytics Professional Certificate', body: 'Issued Aug 2023. Also DataCamp Data Analyst Associate, Jul 2025.', src: 'LinkedIn' },
    ],
    ctaText: 'Bring the question and a sample of the data. We’ll tell you plainly whether ML can answer it.',
    description: 'ML from D3X: machine learning models, data pipelines and honest evaluation, built on your data and shipped into your product.',
  },
  {
    slug: 'ai-engineering',
    num: '03',
    name: 'AI engineering',
    titleLines: ['AI', 'engineering'],
    path: 'build',
    image: 'ai',
    lead: 'LLM assistants and retrieval systems built into real products. AI that cites its sources, keeps a human in the loop and ships to production like any other feature.',
    index: 'LLM assistants, retrieval with sources, AI inside products',
    short: 'LLM assistants, RAG with sources',
    worksWith: ['ml', 'product-building'],
    capsHeading: 'Four kinds of AI work.',
    capsIntro: 'Each one is built inside your product and data, not as a demo on the side.',
    caps: [
      { title: 'LLM assistants', body: 'Assistants for staff or customers that work inside the tools you already use, with clear limits on what they may do.', stack: 'LLMs · Node.js · Python' },
      { title: 'Retrieval with sources', body: 'RAG over your documents and databases. Every answer links to the passage it came from.', stack: 'RAG · embeddings · vector search' },
      { title: 'AI inside existing products', body: 'Summaries, classification and drafting added to web and mobile apps through the same API and login.', stack: 'AI/ML integration · REST APIs' },
      { title: 'Speech & translation', body: 'Speech-to-text and translation pipelines, from transcription to translated output.', stack: 'faster-whisper · NLLB', src: 'Repo' },
    ],
    principles: [
      { title: 'Cites its\nsources.', body: 'Answers point back to the document, record or page they came from, so people can check them.' },
      { title: 'Human in\nthe loop.', body: 'Judgement calls go to a person. The system drafts and suggests; people decide.' },
      { title: 'Does the\nboring parts well.', body: 'Aimed at repetitive work that costs minutes every day, not at the demo.' },
    ],
    principlesNote: 'From Zeeshan’s own words (old site): “I build AI that cites its sources, keeps a human in the loop for judgement calls, and does the boring parts well.”',
    diagram: 'rag',
    stepsHeading: ['Requirements', 'to production.'],
    stepsIntro: 'The same seven steps as every D3X project, with evaluation built into Test. No fixed timelines are promised before scoping.',
    steps: [
      'The task, the users and the data. Is AI the right tool at all?',
      'What a good answer looks like, and what the system must never do.',
      'Model, retrieval and data flow; privacy and access rules.',
      'A working version early, demoed every week against real examples.',
      'Evaluation sets of real questions, plus automated tests in CI.',
      'Into your product through 07 End-to-end deployment.',
      'Monitoring, feedback and model or prompt updates over time.',
    ],
    proofHeading: ['Grounded in', 'study and shipping.'],
    proofIntro: 'Sourced items only. Client AI case studies will appear here once they’re cleared for publication.',
    proof: [
      { kicker: 'Education', title: 'MSc Artificial Intelligence & Data Science', body: 'University of Hull, 2024–25. Majors: deep learning, machine learning, data science, NLP.', src: 'CV' },
      { kicker: 'Research · IEEE HOLM 2024', title: 'Variational quantum neural network for electric contact phenomena', body: 'Co-author. DOI 10.1109/HOLM56222.2024.10768556', src: 'DOI' },
      { kicker: 'Product · AI HR platform', title: 'RecruitSy', body: 'AI HR platform live in 4 months against a 1-year industry norm.', src: 'CV' },
    ],
    ctaText: 'Bring the use case and a sample of the data. We’ll tell you plainly whether AI is the right tool.',
    description: 'AI engineering from D3X: LLM assistants and retrieval systems that cite their sources, keep a human in the loop and ship like any other feature.',
  },
  {
    slug: 'product-building',
    num: '04',
    name: 'Product building',
    titleLines: ['Product', 'building'],
    path: 'build',
    image: 'product',
    imagePosition: '70% 50%',
    lead: 'Web, SaaS and mobile apps on one API and one login. From the brief to a shipped product, with the AI features inside it.',
    index: 'Web, SaaS and mobile apps on one API and one login',
    short: 'Web and mobile products on one API',
    worksWith: ['ai-engineering', 'end-to-end-deployment'],
    capsHeading: 'Four kinds of product work.',
    capsIntro: 'Web and mobile planned together from day one, so the second platform isn’t paid for twice.',
    caps: [
      { title: 'Web apps', body: 'Customer-facing web apps and internal tools, built to be fast and easy to change.', stack: 'Laravel · Symfony · React · Next.js', src: 'CV' },
      { title: 'Mobile apps', body: 'Android and iOS apps from one codebase, talking to the same API as the website.', stack: 'Flutter · React Native', src: 'CV' },
      { title: 'SaaS platforms', body: 'Accounts, roles, billing-ready data models and admin tools for products sold by subscription.', stack: 'Node.js · PHP · MySQL' },
      { title: 'APIs & integrations', body: 'One API and one login behind every surface, plus the third-party services the product needs.', stack: 'REST APIs · OAuth2' },
    ],
    principles: [P.oneApi, P.notDoing, P.minutes],
    principlesNote: SITE_NOTE,
    stepsHeading: ['Brief', 'to shipped.'],
    stepsIntro: 'The same seven steps as every D3X project. No fixed timelines are promised before scoping.',
    steps: [
      'A scoping call: the business, the users and what success looks like.',
      'User stories, data flows and the “not doing” list, agreed before code.',
      'One design language and one API for web and mobile.',
      'A first working version early, then a demo every week.',
      'Automated tests in CI, plus checks on real devices.',
      'Store releases and hosting through 07 End-to-end deployment.',
      'The next release, or documentation and a walkthrough for your team.',
    ],
    proofHeading: ['Grounded in', 'shipped products.'],
    proofIntro: 'Built by Zeeshan before or alongside D3X, with the employer named. Every figure is from the CV.',
    proof: [
      { kicker: 'AI HR platform · DthreeX', title: 'RecruitSy', body: 'Live in 4 months against a 1-year industry norm. $60k pilot revenue from one investor; 10 clients in the first month.', src: 'CV' },
      { kicker: 'Civic engagement · Android', title: 'iVote', body: 'Android app on Google Play, July 2023. 5,000+ registered users in the first 3 months.', src: 'CV' },
      { kicker: 'Real estate · Elite Office Corps', title: 'Crowd Real Estate Funding', body: 'Builder–investor funding platform; $1M+ in investments within the first year.', src: 'CV' },
    ],
    ctaText: 'Tell us what you’re building and who it’s for. You’ll speak with an engineer, not a salesperson.',
    description: 'Product building from D3X: web, SaaS and mobile apps on one API and one login, from brief to shipped product.',
  },
  {
    slug: 'marketing',
    num: '05',
    name: 'Marketing',
    titleLines: ['Marketing'],
    path: 'grow',
    image: 'grow',
    lead: 'Graphic and photo design, content and campaigns that bring the product to market, planned on the same calendar as the releases.',
    index: 'Includes graphic & photo design, content and campaigns',
    short: 'Graphic & photo design, content, campaigns',
    scopePending: true,
    worksWith: ['user-acquisition', 'product-building'],
    capsHeading: 'Four kinds of marketing work.',
    capsIntro: 'Exact scope for each is still being confirmed, and is marked as a placeholder until it is.',
    caps: [
      { title: 'Graphic design', body: 'Brand assets, product visuals and layouts for launches and campaigns.', stack: '', scopePending: true },
      { title: 'Photo design', body: 'Product and brand photography, edited to one consistent grade.', stack: '', scopePending: true },
      { title: 'Content', body: 'Copy and content that explains what the product does, in plain words.', stack: '', scopePending: true },
      { title: 'Campaigns', body: 'Launch and release campaigns timed to what has actually shipped.', stack: '', scopePending: true },
    ],
    principles: [P.measured, P.oneCalendar, P.minutes],
    principlesNote: 'Principles from the D3X concept and Zeeshan’s own words on his site.',
    stepsHeading: ['Brief', 'to launch.'],
    stepsIntro: 'The same seven steps as every D3X project. No fixed timelines are promised before scoping.',
    steps: [
      'The product, the audience and what a good launch looks like.',
      'Deliverables, channels and approvals, written down and agreed.',
      'Visual direction, messaging and the content plan.',
      'Assets and content produced in rounds, reviewed every week.',
      'Checked on real devices and channels before anything goes out.',
      'Released on the same calendar as the product, through 07.',
      'Results reviewed against the product’s analytics; the next round planned.',
    ],
    proofHeading: ['Proof,', 'once it’s cleared.'],
    proofIntro: 'No marketing results are claimed here until they’re sourced and approved for publication.',
    proof: [
      { kicker: 'D3X (DthreeX)', title: 'Design and digital marketing', body: 'Graphic design and digital marketing are part of D3X’s remote services, alongside software and virtual assistant support.', src: 'Site' },
    ],
    ctaText: 'Tell us what you’re launching and who it’s for. We’ll show you how the launch fits the release plan.',
    description: 'Marketing from D3X: graphic and photo design, content and campaigns, planned on the same calendar as your product releases.',
  },
  {
    slug: 'user-acquisition',
    num: '06',
    name: 'User acquisition',
    titleLines: ['User', 'acquisition'],
    path: 'grow',
    image: 'grow',
    imagePosition: '20% 50%',
    lead: 'Lead generation, channels and funnels that bring users to the product, measured against what was built.',
    index: 'Includes lead generation, channels and funnels',
    short: 'Lead generation, channels, funnels',
    scopePending: true,
    worksWith: ['marketing', 'end-to-end-deployment'],
    capsHeading: 'Four kinds of acquisition work.',
    capsIntro: 'Exact scope for each is still being confirmed, and is marked as a placeholder until it is.',
    caps: [
      { title: 'Lead generation', body: 'Finding and qualifying the people most likely to need the product.', stack: '', scopePending: true },
      { title: 'Channels', body: 'Choosing the channels worth paying for, and dropping the ones that aren’t.', stack: '', scopePending: true },
      { title: 'Funnels', body: 'Sign-up and onboarding flows tuned with the product team, not around it.', stack: '', scopePending: true },
      { title: 'CRM & automation', body: 'Follow-ups, pipelines and client onboarding automated in the CRM.', stack: 'Go High Level', src: 'LinkedIn' },
    ],
    principles: [P.measured, P.oneCalendar, P.notDoing],
    principlesNote: 'Principles from the D3X concept and Zeeshan’s own words on his site.',
    stepsHeading: ['Audience', 'to users.'],
    stepsIntro: 'The same seven steps as every D3X project. No fixed timelines are promised before scoping.',
    steps: [
      'Who the product is for, and where those people already are.',
      'Targets, budget and tracking, agreed before spend.',
      'Channel mix, funnel and the events to measure.',
      'Campaigns and automations set up in small, testable pieces.',
      'Tracking verified end to end before money is spent.',
      'Live, alongside product releases through 07.',
      'Reporting, tuning and the next experiment.',
    ],
    proofHeading: ['Grounded in', 'client onboarding.'],
    proofIntro: 'Sourced items only. Client acquisition case studies will appear here once they’re cleared for publication.',
    proof: [
      { kicker: 'CRM · RevUp Solutions', title: 'Go High Level setup', body: 'Led the Go High Level system setup and onboarded more than 100 clients, with automation features for client needs.', src: 'LinkedIn' },
      { kicker: 'Search & ads · Elite Office Corps', title: 'Guru Search', body: 'A Django search engine with sponsored listings so businesses can promote their websites.', src: 'LinkedIn' },
    ],
    ctaText: 'Tell us who you need to reach. We’ll tell you plainly which channels we’d test first.',
    description: 'User acquisition from D3X: lead generation, channels, funnels and CRM automation, measured against what was built.',
  },
  {
    slug: 'end-to-end-deployment',
    num: '07',
    name: 'End-to-end deployment',
    titleLines: ['End-to-end', 'deployment'],
    path: 'both',
    image: 'deploy',
    imagePosition: '60% 50%',
    lead: 'We take the build and the launch to production and keep them running: releases, hosting, monitoring and support, owned by the same team that wrote the code.',
    index: 'Releases, hosting, monitoring and support, end to end',
    short: 'Releases, hosting, monitoring, support',
    worksWith: ['it', 'product-building', 'marketing'],
    capsHeading: 'Where both paths meet.',
    capsIntro: 'Build and Grow ship through one pipeline and one release calendar.',
    caps: [
      { title: 'Releases', body: 'Web deploys and app-store releases through one repeatable pipeline.', stack: 'CI/CD · Jenkins · Docker', src: 'CV' },
      { title: 'Hosting & domains', body: 'Hosting, domains and deployment issues handled by the team that built the product.', stack: 'hosting · domains', src: 'LinkedIn' },
      { title: 'Monitoring', body: 'Errors, uptime and performance watched after launch, not just on launch day.', stack: 'logs · alerts · uptime' },
      { title: 'Support & handover', body: 'Fixes and the next release, or documentation and a walkthrough so your team can run it.', stack: 'documentation · walkthrough', src: 'Site' },
    ],
    principles: [P.sameTeam, P.oneCalendar, P.handover],
    principlesNote: 'Principles from the D3X concept and Zeeshan’s own words on his site.',
    stepsHeading: ['Merge', 'to production.'],
    stepsIntro: 'The same seven steps as every D3X project. No fixed timelines are promised before scoping.',
    steps: [
      'What ships, to whom, and what must not break.',
      'Environments, release rules and rollback, written down.',
      'The pipeline: build, test, release, monitor.',
      'Pipeline and hosting set up alongside the product.',
      'Automated tests gate every release.',
      'Releases to web and app stores, with a rollback ready.',
      'Monitoring, fixes and the next release, or a documented handover.',
    ],
    proofHeading: ['Grounded in', 'shipped releases.'],
    proofIntro: 'Sourced items only. Client deployment case studies will appear here once they’re cleared for publication.',
    proof: [
      { kicker: 'Mobile release · Elite Office Corps', title: 'iVote on Google Play', body: '“iVote Official”, Android 1.0.9, released on Google Play in July 2023.', src: 'Play' },
      { kicker: 'Operations · Elite Office Corps', title: 'Hosting, domains and deployment', body: 'Managed the company’s hosting and domains and resolved deployment issues.', src: 'LinkedIn' },
      { kicker: 'Pipelines · CV', title: 'CI/CD with Jenkins and Docker', body: 'Automated build, test and deploy pipelines used across projects.', src: 'CV' },
    ],
    ctaText: 'Tell us what needs to ship and where it runs today. We’ll map the route to production.',
    description: 'End-to-end deployment from D3X: releases, hosting, monitoring and support, owned by the same team that wrote the code.',
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug)!;
export const servicePath = (s: Service) => `/services/${s.slug}/`;
