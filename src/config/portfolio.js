/**
 * ============================================================
 *  PORTFOLIO CONTENT — edit this file to make the site yours.
 *  Name, links, projects, achievements, skills, door signs and
 *  About-room text all come from here.
 *  Images live in /public/textures — see PERSONALIZE.md.
 * ============================================================
 */

// ---------- You ----------
export const PROFILE = {
    firstName: 'ALISHA',                  // big scribble name in the corridor (keep it short: 3–9 letters works best)
    displayName: 'ALISHA KUMARI',         // name shown in the About room intro
    fullName: 'Alisha Kumari',
    role: 'MERN Stack Developer',
    tagline: ['<', 'mern stack', 'developer', '/>'], // 4 parts shown under your name in the corridor
    roleTag: '(mern stack developer)',    // small line under the name in the About room
    motto: ['"Building scalable, user-centric', 'full-stack web apps"'],
    location: '',
    summary:
        'MERN Stack Developer with strong experience in JavaScript, React.js, Node.js, Express.js and MongoDB. Skilled in developing scalable RESTful APIs, implementing authentication and building responsive full-stack web applications.',
};

// ---------- Links ----------
export const LINKS = {
    email: 'alishakumari72024@gmail.com',
    github: 'https://github.com/Alisha-code123',
    linkedin: 'https://www.linkedin.com/in/alisha-kumari',
    portfolio: 'https://my-protfolio-alisha.vercel.app',
};

// ---------- Corridor doors, map menu and page titles ----------
// The room ids (gallery / studio / about / contact) are fixed; only the text changes.
export const ROOM_NAMES = {
    gallery: { sign: 'PROJECTS', menu: 'Projects', subtitle: 'Explore my projects' },
    studio: { sign: 'WORK', menu: 'Work', subtitle: 'Projects, internship & skills' },
    about: { sign: 'ABOUT', menu: 'About' },
    contact: { sign: 'CONTACT', menu: 'Contact' },
};

// ---------- Projects room (cards on the clothesline) ----------
const g = (name) => `/textures/gallery/${name}.webp`;

export const PROJECTS = [
    {
        id: 'ems',
        title: 'EMS',
        front: g('emsprzod'),           // pencil-sketch card image
        painted: g('emsprzod_painted'), // coloured card image (shown on hover)
        url: '',                        // optional link for the "OPEN PROJECT" button
        description:
            'Employee Management System (EMS): a full-stack app built with MongoDB, Express.js, React.js and Node.js. It includes employee record management, attendance tracking, role-based authentication, dashboard analytics and CRUD operations to streamline HR processes.',
        techStack: [g('mongodblogo'), g('expresslogo'), g('reactlogo'), g('nodelogo')], // exactly 4 logos
    },
    {
        id: 'resume',
        title: 'AI RESUME',
        front: g('resumeprzod'),
        painted: g('resumeprzod_painted'),
        url: '',
        description:
            'AI Resume Builder: an AI-powered resume builder made with the MERN stack. It offers resume creation and editing, AI-generated job descriptions and summaries, secure authentication, a responsive UI and PDF export.',
        techStack: [g('mongodblogo'), g('expresslogo'), g('reactlogo'), g('nodelogo')],
    },
    {
        id: 'canteen',
        title: 'CANTEEN',
        front: g('canteenprzod'),
        painted: g('canteenprzod_painted'),
        url: '',
        description:
            'Canteen Management System: a full-stack app, engineered and deployed with MongoDB, Express.js, React.js and Node.js, that digitizes food ordering and streamlines canteen operations. It has secure authentication, dynamic menu management, real-time order processing, order status tracking and an admin dashboard.',
        techStack: [g('mongodblogo'), g('expresslogo'), g('reactlogo'), g('nodelogo')],
    },
];

// Every logo used above must be listed here (file names in /public/textures/gallery, without .webp)
export const TECH_LOGOS = ['mongodblogo', 'expresslogo', 'reactlogo', 'nodelogo'];

// ---------- About room ----------
const a = (name) => `/textures/about/${name}.webp`;

export const ABOUT_SECTIONS = {
    intro: { title: PROFILE.firstName, subtitle: '< mern stack developer />' },
    awards: { title: 'BACKGROUND', subtitle: 'Education • Internship • Strengths', heading: 'BACKGROUND' },
    journey: { title: 'JOURNEY', subtitle: 'B.Tech @ Synergy Institute (SIET)', heading: 'JOURNEY' },
    skills: { title: 'SKILLS', subtitle: 'React • Node.js • Express • MongoDB • Git', heading: 'SKILLS' },
};

// Three floating cards. cardLabel = big word on the card, items = what opens on click.
export const AWARDS = {
    certs: {
        id: 'award-edu',
        cardLabel: 'EDU',
        layout: 'certificate_grid',
        title: 'Education',
        items: [
            { label: 'B.Tech', date: 'Synergy Institute of Engineering & Technology, Dhenkanal · 2022–2026', image: a('a4_edu0') },
            { label: 'DAV Public School', date: 'Jagannath · 2020–2022', image: a('a4_edu1') },
        ].map((i) => ({ ...i, url: LINKS.linkedin })),
        platformConfig: { label: 'EDUCATION', color: '#1a1a1a', icon: '🎓' },
    },
    wins: {
        id: 'award-work',
        cardLabel: 'WORK',
        layout: 'certificate_grid',
        title: 'Internship',
        items: [
            { label: 'Web Development Intern', date: 'Infotact Solutions · Remote · Feb 2026 – May 2026', image: a('a4_work0'), url: LINKS.linkedin },
        ],
        platformConfig: { label: 'INTERNSHIP', color: '#1a1a1a', icon: '💼' },
    },
    code: {
        id: 'award-strengths',
        cardLabel: 'TRAITS',
        layout: 'certificate_grid',
        title: 'Strengths',
        items: [
            { label: 'Problem Solving', date: 'Strength', image: a('a4_str0') },
            { label: 'Teamwork', date: 'Strength', image: a('a4_str1') },
            { label: 'Quick Learner', date: 'Strength', image: a('a4_str2') },
            { label: 'Full Stack Development', date: 'Strength', image: a('a4_str3') },
        ].map((i) => ({ ...i, url: LINKS.linkedin })),
        platformConfig: { label: 'STRENGTHS', color: '#1a1a1a', icon: '💪' },
    },
};

// Two floating islands. The big 3D letters are part of the island images (uowyspa / freelancewyspa).
export const JOURNEY = {
    subtitle: 'B.Tech @ Synergy Institute (SIET) · 2022–2026',
    leftIsland: { texture: a('uowyspa'), plaque: '2022-2026' },
    rightIsland: { texture: a('freelancewyspa'), plaque: '2026' },
};

export const SKILLS_SUBTITLE = 'React • Node.js • Express • MongoDB • Git';

// Skill balloons (size must be 'large', 'medium' or 'small' to match the balloon image shape)
export const SKILL_BALLOONS = [
    // Large
    { texture: a('reactduzybalon'), paintedTexture: a('reactduzybalon_painted'), label: 'React', size: 'large', x: -2.5, y: 2, z: 0.3, phase: 0 },
    { texture: a('nodeduzybalon'), paintedTexture: a('nodeduzybalon_painted'), label: 'Node.js', size: 'large', x: 2.5, y: 2.5, z: 0.2, phase: 1.5 },
    { texture: a('expressduzybalon'), paintedTexture: a('expressduzybalon_painted'), label: 'Express', size: 'large', x: 0, y: 3, z: 0.5, phase: 3 },
    // Medium
    { texture: a('JSSREDNIBALON'), paintedTexture: a('JSSREDNIBALON_painted'), label: 'JavaScript', size: 'medium', x: -4, y: 1, z: -0.3, phase: 0.8 },
    { texture: a('csssrednibalon'), paintedTexture: a('csssrednibalon_painted'), label: 'CSS', size: 'medium', x: 4, y: 1.5, z: -0.2, phase: 2.2 },
    { texture: a('tailwindsrednibalon'), paintedTexture: a('tailwindsrednibalon_painted'), label: 'Tailwind CSS', size: 'medium', x: 0, y: 0.5, z: -0.4, phase: 4 },
    // Small
    { texture: a('htmlmalybalon'), paintedTexture: a('htmlmalybalon_painted'), label: 'HTML', size: 'small', x: -5.5, y: 2.5, z: -0.8, phase: 1.2 },
    { texture: a('gitmalybalon'), paintedTexture: a('gitmalybalon_painted'), label: 'Git', size: 'small', x: 5.5, y: 3, z: -0.7, phase: 2.8 },
    { texture: a('mongomalybalon'), paintedTexture: a('mongomalybalon_painted'), label: 'MongoDB', size: 'small', x: -3, y: 4.5, z: -0.5, phase: 3.5 },
    { texture: a('apimalybalon'), paintedTexture: a('apimalybalon_painted'), label: 'REST APIs', size: 'small', x: 3.5, y: 4, z: -0.6, phase: 4.5 },
];

// ---------- Contact room barrels (up to 4; empty URLs are hidden) ----------
export const CONTACT_BARRELS = [
    { label: 'LINKEDIN', url: LINKS.linkedin },
    { label: 'GITHUB', url: LINKS.github },
    { label: 'PORTFOLIO', url: LINKS.portfolio },
].filter((b) => b.url);
