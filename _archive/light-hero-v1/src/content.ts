// All copy comes from Liyani's own profile. Nothing here is invented:
// no metrics, no URLs, no per-project tech claims that were not provided.

export const intro =
  'I build the parts of a web application that have to be right: REST APIs, authentication, role-based access and the databases behind real business workflows, with React interfaces on top.';

export const stack: { group: string; items: string[] }[] = [
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT auth', 'RBAC'] },
  { group: 'Database', items: ['PostgreSQL', 'MongoDB', 'Prisma ORM'] },
  { group: 'Frontend', items: ['React.js', 'JavaScript', 'HTML5', 'CSS3'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'VS Code'] },
];

export const projects: { name: string; summary: string; scope: string[] }[] = [
  {
    name: 'LaxmiPath',
    summary:
      'A platform for women entrepreneurs, with business directories, user management, APIs and the backend workflows that connect them.',
    scope: ['Business directory', 'User management', 'APIs'],
  },
  {
    name: 'Salary Desk',
    summary:
      'An HRMS and payroll system covering employees, attendance, timesheets, payroll runs and administration.',
    scope: ['Attendance', 'Timesheets', 'Payroll'],
  },
  {
    name: 'Store Vision AI',
    summary:
      'Retail intelligence built on computer vision: recognising customers and tracking repeat visits.',
    scope: ['Computer vision', 'Customer recognition', 'Repeat visits'],
  },
];
