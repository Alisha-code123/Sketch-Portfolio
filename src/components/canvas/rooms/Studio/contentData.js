/**
 * Studio Content Data — Alisha's screens in the monitor tower.
 *
 * Device shapes: 'tv' (wide CRT), 'monitor' (thin desktop), 'phone' (vertical).
 * TVs show projects and the internship, monitors show skills, phones show profile links.
 */
import { LINKS } from '../../../../config/portfolio';

export const PLATFORM_CONFIG = {
    project: { color: '#0EA5E9', accentColor: '#0369a1', icon: '▶', label: 'Project', shape: 'tv' },
    internship: { color: '#6366F1', accentColor: '#4338ca', icon: '💼', label: 'Internship', shape: 'tv' },
    skill: { color: '#16A34A', accentColor: '#15803d', icon: '🛠', label: 'Skills', shape: 'monitor' },
    profile: { color: '#F59E0B', accentColor: '#b45309', icon: '🔗', label: 'Profile', shape: 'phone' },
};

const S = (name) => `/textures/studio/${name}.webp`;
const tv = (n) => ({ frontTexture: S(`tvfront_${n}`), paintedFrontTexture: S(`tvfront_${n}_painted`) });
const mon = (n) => ({ frontTexture: S(`monitorfront_skill${n}`), paintedFrontTexture: S(`monitorfront_skill${n}_painted`) });
const ph = (n) => ({ frontTexture: S(`phonefront_prof${n}`), paintedFrontTexture: S(`phonefront_prof${n}_painted`) });

const MERN = 'MongoDB · Express · React · Node';

const RAW_CONTENT_DATA = [
    // ============ Projects & internship (TVs) ============
    { id: 'pr-1', platform: 'project', title: 'Employee Management System (EMS)', date: MERN, ...tv('ems'),
      description: 'A full-stack Employee Management System using MongoDB, Express.js, React.js and Node.js. Includes employee record management, attendance tracking, role-based authentication, dashboard analytics and CRUD operations to streamline HR processes.',
      url: '' },
    { id: 'pr-2', platform: 'project', title: 'AI Resume Builder', date: 'MERN Stack', ...tv('resume'),
      description: 'An AI-powered Resume Builder built with the MERN stack. Features resume creation and editing, AI-generated job descriptions and summaries, secure authentication, a responsive UI and PDF export.',
      url: '' },
    { id: 'pr-3', platform: 'project', title: 'Canteen Management System', date: MERN, ...tv('canteen'),
      description: 'A full-stack Canteen Management System, engineered and deployed to digitize food ordering and streamline canteen operations. Secure authentication, dynamic menu management, real-time order processing, order status tracking and an admin dashboard to optimize workflow and reduce manual workload.',
      url: '' },
    { id: 'in-1', platform: 'internship', title: 'Web Development Intern', date: 'Feb 2026 – May 2026', sortDate: '2026-05-31', ...tv('internship'),
      description: 'Infotact Solutions (Remote). Developed responsive web applications using full stack technologies, integrated frontend interfaces with backend APIs, improved application performance and UI responsiveness, and collaborated with the development team on live projects.',
      url: LINKS.linkedin },

    // ============ Skills (monitors) ============
    ...[
        ['Frontend', 'React.js, HTML5, CSS3, JavaScript, Tailwind CSS.'],
        ['Backend', 'Node.js, Express.js.'],
        ['Database', 'MongoDB.'],
        ['Tools', 'Git, GitHub, VS Code, Postman.'],
        ['Concepts', 'REST APIs, CRUD, JWT Authentication.'],
    ].map(([title, description], i) => ({ id: `skill-${i}`, platform: 'skill', title, description, date: 'Skills', ...mon(i), url: '' })),

    // ============ Profile links (phones) ============
    { id: 'cp-0', platform: 'profile', title: 'LinkedIn', description: 'Connect with me on LinkedIn.', date: 'Profile', ...ph(0), url: LINKS.linkedin },
    { id: 'cp-1', platform: 'profile', title: 'GitHub', description: 'Browse my code and projects on GitHub.', date: 'Profile', ...ph(1), url: LINKS.github },
    { id: 'cp-2', platform: 'profile', title: 'Portfolio', description: 'My portfolio website.', date: 'Profile', ...ph(2), url: LINKS.portfolio },
];

export const CONTENT_DATA = RAW_CONTENT_DATA;

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.sortDate || 0) - new Date(a.sortDate || 0))[0];
};
