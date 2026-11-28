/**
 * Every piece of personal content on the site lives here.
 *
 * Rule for this file: only facts Liyani has provided. Optional fields that
 * are empty are simply not rendered, so nothing on the site is invented and
 * there are no placeholder links. Fill them in when the real value exists.
 */
import portrait from './assets/liyani-portrait.jpg';
import lmsLogin from './assets/lms-login.png';
import lmsCourse from './assets/lms-course.png';
import lmsAnalytics from './assets/lms-analytics.png';
import lmsLiveClass from './assets/lms-live-class.png';
import tmsDashboard from './assets/tms-dashboard.webp';
import tmsTasks from './assets/tms-tasks.webp';
import tmsMeetings from './assets/tms-meetings.webp';
import tmsTraining from './assets/tms-training.webp';
import certTcsYuva from './assets/cert-tcs-yuva-ai.webp';
import certInfosysJava from './assets/cert-infosys-java.webp';
import certGanpat from './assets/cert-ganpat-code-connection.webp';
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
  email: 'patelliyani@gmail.com',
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
  /** Real screenshots, shown whole with thumbnails to switch between them. */
  screenshots?: { src: string; label: string; alt: string }[];
  liveUrl?: string;
  githubUrl?: string;
  /** Which drawn cover to use when there are no screenshots or image. */
  cover?: 'lms';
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
    screenshots: [
      {
        src: lmsLogin,
        label: 'Sign in',
        alt: 'LMS sign-in page with an illustrated learning panel and an email and password form',
      },
      {
        src: lmsCourse,
        label: 'Student course view',
        alt: 'Student course page for Compiler Design with course progress, summary, quiz and doubt buttons, and an embedded PDF',
      },
      {
        src: lmsAnalytics,
        label: 'AI performance analyzer',
        alt: 'AI performance analyzer with a subject-wise score chart, an overall level gauge and per-subject quiz results',
      },
      {
        src: lmsLiveClass,
        label: 'Live class',
        alt: 'Teacher live-class workspace with a teaching whiteboard, coding area, recording controls and a video meeting panel',
      },
    ],
    cover: 'lms',
  },
  {
    name: 'Task Management & Meeting Scheduler System',
    kind: 'Internal operations platform',
    description:
      'A full-stack internal operations platform for coordinating projects, managing task workflows, scheduling meetings without overlaps and collaborating in real time, without relying on external paid SaaS tools.',
    scope: [
      'Admin, manager & employee roles',
      'Projects, Kanban & list task views',
      'Meeting conflict detection',
      'Built-in virtual meeting rooms',
      'Live chat & presence',
      'Real-time notifications',
      'Activity log & dashboards',
    ],
    stack: [
      'React',
      'Vite',
      'React Router',
      'Tailwind CSS',
      'Recharts',
      'Node.js',
      'Express.js',
      'Sequelize',
      'MySQL',
      'Socket.IO',
      'JWT',
      'Bcrypt',
    ],
    githubUrl: 'https://github.com/Liyanipatel27/Task-management-system',
    challenges: [
      "Checking every participant's existing schedule in MySQL before a meeting is created, so bookings never overlap.",
      'Running meeting rooms, chat and online/offline presence natively over WebSockets instead of using Zoom or Google Meet.',
      'Enforcing role permissions consistently in both the API middleware and the UI.',
    ],
    screenshots: [
      {
        src: tmsDashboard,
        label: 'Dashboard',
        alt: 'System overview dashboard with totals for tasks, projects, members and meetings, recent active tasks and upcoming meetings',
      },
      {
        src: tmsTasks,
        label: 'Tasks',
        alt: 'Task list with priority, project and owner filters, CSV export and a task row showing priority, team, due date and status',
      },
      {
        src: tmsMeetings,
        label: 'Meetings',
        alt: 'Meetings page with upcoming and history tabs and a scheduled meeting showing date, time, participants and organizer',
      },
      {
        src: tmsTraining,
        label: 'Training hub',
        alt: 'Training hub listing corporate training modules with quiz and assessment status',
      },
    ],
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

export const education: { degree: string; institution: string; /** Leave '' to hide. */ period: string; /** Grade shown beside the institution. */ result?: string }[] = [
  { degree: 'B.Tech', institution: 'Ganpat University', period: '', result: 'CGPA 8.76' },
];

/** From Liyani's certificates. `date` is the completion or award date. */
export type Certificate = {
  title: string;
  issuer: string;
  detail: string;
  date: string;
  /** Image of the certificate (import it like the screenshots). Shown as a preview that opens full size. */
  image?: string;
  /** Official verification page, if the issuer provides one. */
  verifyUrl?: string;
};

export const certificates: Certificate[] = [
  {
    title: 'YUVA AI For All',
    issuer: 'TCS iON',
    detail: 'Course offered by the IndiaAI Mission',
    date: 'Nov 2026',
    image: certTcsYuva,
  },
  {
    title: 'Java Concepts',
    issuer: 'Infosys Springboard',
    detail: 'Course completion',
    date: 'Aug 2024',
    image: certInfosysJava,
    verifyUrl: 'https://verify.onwingspan.com',
  },
  {
    title: '3rd Rank: Code Connection',
    issuer: 'Ganpat University',
    detail: 'Convergence-2024, a national-level technical symposium at U. V. Patel College of Engineering',
    date: 'Mar 2024',
    image: certGanpat,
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
