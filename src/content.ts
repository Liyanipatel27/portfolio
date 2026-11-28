/**
 * Every piece of personal content on the site lives here.
 *
 * Rule for this file: only facts Liyani has provided. Optional fields that
 * are empty are simply not rendered, so nothing on the site is invented and
 * there are no placeholder links. Fill them in when the real value exists.
 */
import portrait from './assets/liyani-portrait.jpg';
import type { Silhouette } from './particles/silhouette';

export type Link = { label: string; href: string };

export const profile = {
  name: 'Liyani Patel',
  firstName: 'Liyani',
  /** Shown in the hero as "<bold> <italic>". */
  roleBold: 'Full Stack',
  roleItalic: 'Developer',
  roleLong: 'Full Stack Developer | Backend Developer',
  company: 'Yiion Systems',
  intro:
    "Hi, I'm Liyani Patel. I'm a full stack developer at Yiion Systems with a B.Tech from Ganpat University. I build real-world web applications, with most of my work on the backend: REST APIs, authentication and authorization, database management and the business workflows that run on top of them.",

  /**
   * Contact channels. Leave a value as '' and it will not be shown.
   * Example: email: 'name@example.com'
   */
  email: '',
  github: 'https://github.com/Liyanipatel27',
  linkedin: 'https://www.linkedin.com/in/liyani-patel-1476b52a1/',
};

/**
 * The particle portrait. Particles are sampled from `src`, fly in and form
 * it; then, with `photo: true`, the image itself fades in underneath and the
 * particles settle into a sparkle on top.
 *
 * To replace it: import another image above and set `silhouette`:
 *  - `null` when the image is on a black background (like this one);
 *  - `softOval` (from './particles/silhouette') for an ordinary photo, or a
 *    hand-fitted function like `liyaniSilhouette` to cut out the background.
 * Set `photo: false` for particles only.
 */
export const portraitConfig: { src: string; alt: string; silhouette: Silhouette | null; photo: boolean } = {
  src: portrait,
  alt: 'Portrait of Liyani Patel smiling, wearing glasses, dissolving into points of light',
  silhouette: null,
  photo: true,
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'Role-Based Access Control'] },
  { group: 'Database', items: ['PostgreSQL', 'MongoDB', 'Prisma ORM'] },
  { group: 'Frontend', items: ['React.js', 'JavaScript', 'HTML5', 'CSS3'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code'] },
];

export const services: { title: string; body: string }[] = [
  {
    title: 'Backend & API development',
    body: 'REST APIs built with Node.js and Express.js that the rest of the application can depend on.',
  },
  {
    title: 'Authentication & access control',
    body: 'Sign-in with JWT and role-based access control, so each user sees and does only what their role allows.',
  },
  {
    title: 'Database management',
    body: 'Data modelled and managed in PostgreSQL and MongoDB, with Prisma ORM between the code and the database.',
  },
  {
    title: 'Full stack web applications',
    body: 'React.js interfaces wired to those APIs, from the first screen through to the business workflow behind it.',
  },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  /** What the product covers, taken from the description. */
  scope: string[];
  /** Technologies used on this project. Add when confirmed. */
  stack?: string[];
  /** Your own contribution. Add when ready. */
  contribution?: string;
  /** Key technical challenges. Add when ready. */
  challenges?: string[];
  /** Screenshot or cover image (import it like the portrait). */
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  /** Which drawn cover to use when there is no image. */
  cover: 'lms' | 'vision';
};

export const projects: Project[] = [
  {
    name: 'Learning Management System',
    kind: 'AI-enhanced LMS',
    description:
      'A full-stack learning platform for admins, teachers and students: courses built from chapters and modules, quizzes, file and coding assignments, progress tracking and automatic PDF certificates, with AI features powered by Google Gemini.',
    scope: [
      'Admin, teacher & student roles',
      'AI doubt solver, summarizer & quiz generator',
      'Coding lab in 5 languages',
      'Progress tracking',
      'PDF certificates',
    ],
    stack: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Google Gemini', 'Piston API', 'Cloudinary'],
    liveUrl: 'https://learning-management-system-teal-seven.vercel.app',
    githubUrl: 'https://github.com/Liyanipatel27/learning-management-system',
    cover: 'lms',
  },
  {
    name: 'Store Vision AI',
    kind: 'Retail intelligence',
    description:
      'An AI-powered retail intelligence solution using computer vision for customer recognition and repeat-visit tracking.',
    scope: ['Computer vision', 'Customer recognition', 'Repeat-visit tracking'],
    cover: 'vision',
  },
];

export const experience: {
  role: string;
  company: string;
  /** e.g. 'Jan 2025 – Present'. Leave '' to hide. */
  period: string;
  points: string[];
}[] = [
  {
    role: 'Full Stack Developer',
    company: 'Yiion Systems',
    period: '',
    points: [
      'Building real-world web applications.',
      'Backend API development and database management.',
      'Authentication, authorization and business workflows.',
    ],
  },
];

export const education: { degree: string; institution: string; /** Leave '' to hide. */ period: string }[] = [
  { degree: 'B.Tech', institution: 'Ganpat University', period: '' },
];

/** From Liyani's certificates. `date` is the completion or award date. */
export const certificates: { title: string; issuer: string; detail: string; date: string }[] = [
  {
    title: 'YUVA AI For All',
    issuer: 'TCS iON',
    detail: 'Course offered by the IndiaAI Mission',
    date: 'Nov 2026',
  },
  {
    title: 'Java Concepts',
    issuer: 'Infosys Springboard',
    detail: 'Course completion',
    date: 'Aug 2024',
  },
  {
    title: '3rd Rank: Code Connection',
    issuer: 'Ganpat University',
    detail: 'Convergence-2024, a national-level technical symposium at U. V. Patel College of Engineering',
    date: 'Mar 2024',
  },
];

/** "Components": the building blocks of the systems Liyani works on. */
export const components: { title: string; body: string; icon: 'api' | 'key' | 'shield' | 'db' | 'flow' | 'ui' }[] = [
  { title: 'REST APIs', body: 'Resource endpoints in Express.js on Node.js, tested with Postman.', icon: 'api' },
  { title: 'JWT authentication', body: 'Signed tokens that identify the user on every request.', icon: 'key' },
  { title: 'Role-based access', body: 'Permissions decided by role before any data is returned.', icon: 'shield' },
  { title: 'Data layer', body: 'PostgreSQL and MongoDB, accessed through Prisma ORM.', icon: 'db' },
  { title: 'Business workflows', body: 'Multi-step processes such as enrolment, assignments, grading and progress tracking.', icon: 'flow' },
  { title: 'React interfaces', body: 'React.js screens that sit on top of the APIs.', icon: 'ui' },
];

export const nav: { label: string; id: string }[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Service', id: 'services' },
  { label: 'Project', id: 'projects' },
  { label: 'Components', id: 'components' },
  { label: 'Contact', id: 'contact' },
];

export function contactLinks(): Link[] {
  const links: Link[] = [];
  if (profile.email) links.push({ label: 'Email', href: `mailto:${profile.email}` });
  if (profile.github) links.push({ label: 'GitHub', href: profile.github });
  if (profile.linkedin) links.push({ label: 'LinkedIn', href: profile.linkedin });
  return links;
}
