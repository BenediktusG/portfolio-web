export const profile = {
  name: 'Benediktus Gianto Jarod',
  short: 'Benediktus G. Jarod',
  title: 'Software Engineer & Competitive Programmer',
  email: 'benediktus.gianto.jarod@gmail.com',
  links: {
    github: 'https://github.com/BenediktusG',
    linkedin: 'https://linkedin.com/in/benediktus-gianto',
    codeforces: 'https://codeforces.com/profile/BenGJ',
  },
  gpa: '3.96',
};

export interface Item {
  id?: string;
  title: string;
  meta: string;
  text?: string;
  link?: { href: string; label: string };
}

export interface Group {
  id: 'contest' | 'work' | 'project' | 'learn';
  anchor: string;
  name: string;
  blurb: string;
  countLabel: string;
  items: Item[];
  footer?: { text: string; href: string; label: string };
}

const gh = profile.links.github;

const contest: Item[] = [
  { title: 'ICPC Asia Jakarta', meta: '2026 · Honorable Mention' },
  { title: 'INC, ICPC Asia Jakarta Preliminary', meta: '2026 · Silver Medal, 3rd place' },
  { title: 'GEMASTIK XIX', meta: '2026 · Best of Region 3' },
  { title: 'Veternity, UPN Veteran Yogyakarta', meta: '2025 · 3rd Place' },
  { title: 'GEMASTIK XVIII', meta: '2025 · Best of Region 3' },
  { title: 'National Science Olympiad (OSN), Mathematics', meta: '2022 · Bronze Medal' },
];

const work: Item[] = [
  {
    id: 'item-dsitd',
    title: 'Data Engineer, DSITD',
    meta: 'Hasanuddin University · Jan to Sep 2026',
    text: 'Defined KPIs with stakeholders, built Mage AI and ClickHouse pipelines for the analysts’ dashboards, and validated datasets before they went into reports.',
  },
  {
    title: 'Teaching backend, GDG on Campus',
    meta: 'Aug 2025 to Aug 2026',
    text: 'Developed the learning materials for the backend path and taught fast, secure API design and cloud services.',
  },
  {
    title: 'Problem setter, Recursion 1.0',
    meta: 'Dec 2024 to Apr 2025',
    text: 'Designed problems, wrote their statements and built edge-case tests.',
  },
];

const projects: Item[] = [
  {
    title: 'AtomicBook',
    meta: '2026 · Go, PostgreSQL, Redis, Docker, k6',
    text: 'Ticket booking API. PostgreSQL row locks stop concurrent bookings from overselling an event, and Redis serves event reads.',
    link: { href: `${gh}/atomic-book`, label: 'GitHub' },
  },
  {
    title: 'Multi-tenant task manager',
    meta: '2025 · Node.js, Express, Prisma, Socket.IO, Redis',
    text: 'REST and WebSocket API with separate workspaces for each tenant and real-time task updates.',
    link: { href: `${gh}/task-manager`, label: 'GitHub' },
  },
  {
    title: 'Telco Match',
    meta: '2025 · Team project · Python, TensorFlow, ONNX, TypeScript',
    text: 'Offer recommendation system for a telecom company. An MLP model turns customer behavior into an embedding, which is matched to offers by cosine similarity, and results are served through a website and an API. My role: backend and project manager. The source code is not public.',
  },
  {
    title: 'Real-time Bitcoin pipeline',
    meta: '2026 · Team project · Kafka, Spark, ClickHouse, Grafana, Python',
    text: 'My part: cloud infrastructure. Simulated order data streams through Kafka into Spark and ClickHouse.',
    link: { href: `${gh}/bitcoin-realtime-big-data`, label: 'GitHub' },
  },
  {
    title: 'Post-quantum JWT benchmark',
    meta: 'Thesis, in progress · Go, k6, Docker',
    text: 'Six signature algorithms through the same request path, load-tested with k6. Results are still being collected.',
    link: { href: `${gh}/mldsa-jwt-benchmark`, label: 'GitHub' },
  },
];

const learn: Item[] = [
  {
    id: 'item-degree',
    title: 'Informatics Engineering, Hasanuddin University',
    meta: `2023 to present · GPA ${profile.gpa} · Beasiswa Unggulan awardee`,
  },
  {
    title: 'Asah led by Dicoding, Front-End Web & Back-End with AI',
    meta: 'Cohort · Aug to Dec 2025 · Remote',
    text: 'Won the Best Capstone award. My role: Backend and Project Manager.',
  },
  { title: 'AWS Academy Cloud Foundations', meta: 'Jun 2026 · Graduate training badge' },
  { title: 'SOI Asia online courses', meta: 'Mar 2026', text: 'Operating the Internet and Understanding the Internet.' },
  {
    title: 'Dicoding certifications',
    meta: 'Jan and Nov 2025',
    text: 'Architecting on AWS, Back-End Fundamentals with JavaScript, Node.js Application Developer, AI Basics, and Cloud and Gen AI on AWS.',
  },
  {
    title: 'Kaggle courses',
    meta: 'Jul 2024',
    text: 'Intro to Machine Learning, Intermediate Machine Learning, Feature Engineering and Data Visualization.',
  },
  { title: 'EF SET English Certificate', meta: 'Score 63/100 · C1 Advanced' },
];

const words = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
export const word = (n: number) => words[n] ?? String(n);

export const groups: Group[] = [
  {
    id: 'contest', anchor: 'g-contest', name: 'Competition',
    blurb: 'Six results: three in 2026, two in 2025, and an olympiad medal in 2022.',
    countLabel: `${contest.length} results`, items: contest,
    footer: { text: 'Practice and rating: ', href: profile.links.codeforces, label: 'Codeforces profile (BenGJ)' },
  },
  {
    id: 'work', anchor: 'g-work', name: 'Job experience',
    blurb: 'Three roles between December 2024 and September 2026: data engineering, teaching and problem setting.',
    countLabel: `${work.length} roles`, items: work,
  },
  {
    id: 'project', anchor: 'g-project', name: 'Projects',
    blurb: `${word(projects.length)} projects: two backend APIs, two team projects (a data pipeline and an offer recommender), and a thesis in progress.`,
    countLabel: `${projects.length} projects`, items: projects,
  },
  {
    id: 'learn', anchor: 'g-learn', name: 'Study and learning',
    blurb: 'A degree in progress, a Dicoding Asah cohort, and courses and certificates in cloud, backend, networking and machine learning.',
    countLabel: `GPA ${profile.gpa}`, items: learn,
  },
];

export const highlights = [
  { href: '#g-contest', cat: 'contest', title: 'ICPC Honorable Mention, INC Silver Medal', sub: 'Both 2026 · six contest results in total' },
  { href: '#item-dsitd', cat: 'work', title: 'Data Engineer, DSITD', sub: 'Jan to Sep 2026 · Mage AI and ClickHouse pipelines' },
  { href: '#g-project', cat: 'project', title: `${word(projects.length)} projects in Go, Node.js and Python`, sub: 'Backend APIs, a team data pipeline, a thesis in progress' },
  { href: '#item-degree', cat: 'learn', title: `GPA ${profile.gpa}, Beasiswa Unggulan awardee`, sub: 'Informatics Engineering, Hasanuddin University' },
];

// Timeline: --l is the start and --w the width, as a percentage of Dec 2024 to Dec 2026 (4% per month).
export const timeline = [
  { cat: 'learn', title: 'Informatics Engineering, Hasanuddin University', when: '2023 to present', l: 0, w: 100 },
  { cat: 'contest', title: 'Competition preparation', when: '2025 to 2026', l: 4, w: 96, approx: true },
  { cat: 'work', title: 'Problem setter, Recursion 1.0', when: 'Dec 2024 to Apr 2025', l: 0, w: 20 },
  { cat: 'work', title: 'Teaching backend, GDG on Campus', when: 'Aug 2025 to Aug 2026', l: 32, w: 52 },
  { cat: 'learn', title: 'Asah cohort, Front-End Web & Back-End with AI', when: 'Aug to Dec 2025', l: 32, w: 20 },
  { cat: 'work', title: 'Data Engineer, DSITD', when: 'Jan to Sep 2026', l: 52, w: 36 },
];

export const chips: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Go', 'Python', 'JavaScript', 'C++', 'C', 'Java'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Hapi', 'Django', 'Prisma'] },
  { group: 'Data', items: ['PostgreSQL', 'MySQL', 'ClickHouse', 'Firestore', 'Redis', 'Mage AI', 'Pandas'] },
];
