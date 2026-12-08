import type { Src } from './site';

export interface WorkItem {
  year: string;
  title: string;
  context: string;
  outcome: string;
  src: Src;
  kind: string;
}

/** Selected work from the founder's record. Built by Zeeshan before or alongside D3X; employers named. */
export const SELECTED_WORK: WorkItem[] = [
  { year: '2025', title: 'RecruitSy', kind: 'Web · Mobile · AI', context: 'AI HR platform · DthreeX', outcome: 'Live in 4 months vs a 1-year norm · $60k pilot · 10 clients in month one', src: 'CV' },
  { year: '2024', title: 'IEEE HOLM paper', kind: 'Research', context: 'Research · co-author', outcome: 'Variational quantum neural network for electric contact phenomena', src: 'DOI' },
  { year: '2023', title: 'iVote', kind: 'Mobile · Android', context: 'Civic voting app · Elite Office Corps', outcome: 'Android app on Google Play, July 2023 · 5,000+ registered users in the first 3 months', src: 'CV' },
  { year: '2022', title: 'Crowd Real Estate Funding', kind: 'Web', context: 'Builder–investor platform · Elite Office Corps', outcome: '$1M+ in investments in the first year', src: 'CV' },
  { year: '2021', title: 'KIHS admissions portal', kind: 'Web', context: 'Kulsum Institute of Health Sciences', outcome: 'A custom portal managing thousands of admissions a year', src: 'CV' },
];

/** Further projects listed on LinkedIn. Only the text LinkedIn gives; no invented descriptions. */
export const MORE_PROJECTS: { title: string; dates: string; assoc?: string; note?: string }[] = [
  { title: 'Guru Search', dates: 'Aug 2021 – Present', assoc: 'Elite Office Corps', note: "A search engine built on Django using Microsoft's API technology, with sponsored listings for businesses." },
  { title: 'CEISE', dates: 'Oct 2022 – Jan 2023', assoc: 'Sigma Labs', note: 'A platform for workshops, developer contests, researcher publications and company–developer networking.' },
  { title: 'AcademyX', dates: 'Jun 2024', note: 'A learning management system built in TypeScript and Node.js.' },
  { title: 'EquidityPro', dates: 'Jan 2023 – Present', assoc: 'Elite Office Corps' },
  { title: 'Cardio of American', dates: 'Jan 2023 – Present', assoc: 'Elite Office Corps' },
  { title: 'Community Management System', dates: 'Nov 2022 – Present', assoc: 'Elite Office Corps' },
  { title: 'Advanced Health Dental', dates: 'Oct 2022 – Present' },
  { title: 'Quran Website', dates: 'Nov 2022' },
];

export const CERTIFICATIONS: { name: string; issuer: string; date: string; url?: string }[] = [
  { name: 'Data Analyst Associate', issuer: 'DataCamp', date: 'Jul 2025', url: 'https://www.datacamp.com/certificate/DAA0015989195693' },
  { name: 'SQL Server Developer', issuer: 'DataCamp', date: 'Aug 2024', url: 'https://www.datacamp.com/completed/statement-of-accomplishment/track/0a0c324657f721750187c03b4c14d0bd175bb830' },
  { name: 'React.js: Building an Interface', issuer: 'LinkedIn', date: 'Jan 2024', url: 'https://www.linkedin.com/learning/certificates/25d32c2b5cadaed9cdad092305e8cb718958ce08dbe3676e2086db190602ce2d/' },
  { name: 'React.js Essential Training', issuer: 'LinkedIn', date: 'Dec 2023', url: 'https://www.linkedin.com/learning/certificates/3c7aed985fa12dc6f0ec40a3bec709af07d59e0c4af4ee5fa8b714eb760f0b3b/' },
  { name: 'Google Advanced Data Analytics Professional Certificate', issuer: 'Google', date: 'Aug 2023' },
  { name: 'Google Data Analytics', issuer: 'Google', date: 'Jul 2023', url: 'https://coursera.org/share/d5973cce906fc9283f45674f46d3e512' },
  { name: 'SQL (Basic)', issuer: 'HackerRank', date: 'Jan 2023', url: 'https://www.hackerrank.com/certificates/4b19c6f1be73' },
  { name: 'Go (Basic)', issuer: 'HackerRank', date: 'Jan 2023', url: 'https://www.hackerrank.com/certificates/77ddbc88bbd6' },
  { name: 'C++ (Basic)', issuer: 'HackerRank', date: 'Sep 2020', url: 'https://www.hackerrank.com/certificates/ec52e0a27166' },
  { name: 'Responsive Web Design', issuer: 'freeCodeCamp', date: 'Aug 2020', url: 'https://freecodecamp.org/certification/fccd01ed2cb-493e-42c9-864e-7b6443e2003c/responsive-web-design' },
];

/** Career record from LinkedIn (dates as LinkedIn gives them). */
export const CAREER: { when: string; role: string; org: string }[] = [
  { when: 'Aug 2026 – now', role: 'Chief Software Engineer', org: 'AdventEHR' },
  { when: 'Jun 2025 – now', role: 'Chief Technology Officer', org: 'RecruitSy' },
  { when: 'May – Jul 2025', role: 'Senior Full Stack Engineer', org: 'RevUp Solutions' },
  { when: 'Jun 2021 – May 2025', role: 'Full Stack Engineer → Senior → Product Manager', org: 'Elite Office Corps' },
  { when: 'Oct 2021 – Jun 2024', role: 'Full Stack Engineer → Senior', org: 'Sigma Labs' },
  { when: 'Feb 2022 – Jan 2023', role: 'Full Stack Developer', org: 'Kulsum International Hospital' },
  { when: 'Feb 2019 – Jun 2021', role: 'Full Stack Developer', org: 'Geo Solutions' },
];
