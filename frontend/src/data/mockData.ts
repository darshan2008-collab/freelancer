import { User, ServiceCategory, Project, ProjectApplication, Contract, Conversation, Message, Review, Transaction, Notification, PortfolioItem, SiteContent, LiveUserSession, AdminAccount, TeamMember, TeamTask, PreviousProject } from '@/types';

export const SUPER_ADMIN_CREDENTIALS = {
  username: 'superadmin',
  email: 'superadmin@devsphere.studio',
  password: 'SuperAdmin@2026',
  name: 'Master Super Admin',
  roleTitle: 'Studio Owner & Master Super Admin',
};

export const INITIAL_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Darshan',
    role: 'Lead Full Stack Developer',
    avatar: '',
    githubUrl: 'https://github.com/darshan2008-collab',
    linkedinUrl: 'https://linkedin.com',
    portfolioUrl: '',
    skills: ['Lead Developer', 'Full Stack', 'Web Development', 'React', 'Next.js', 'Node.js', 'System Architecture'],
    bio: 'Lead architect specializing in full-stack engineering, scalable microservices, and end-to-end web platforms.',
    email: 'darshan@devsphere.studio',
    phone: '',
    username: 'darshan',
    password: 'Darshan@2026',
    assignedProjectsCount: 0,
  },
  {
    id: 'team-2',
    name: 'Nagul Shree',
    role: 'Website Security Specialist',
    avatar: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    portfolioUrl: '',
    skills: ['Website Security', 'Cybersecurity', 'Penetration Testing', 'OWASP Top 10', 'Vulnerability Assessment'],
    bio: 'Specialized in hardening web platforms, security audits, vulnerability scanning, and threat prevention.',
    email: 'nagulshree@devsphere.studio',
    phone: '',
    username: 'nagulshree',
    password: 'NagulShree@2026',
    assignedProjectsCount: 0,
  },
  {
    id: 'team-3',
    name: 'Dharanitharan',
    role: 'UI/UX Designer & Frontend Developer',
    avatar: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    portfolioUrl: '',
    skills: ['UI/UX Design', 'Frontend Development', 'Figma', 'React', 'Tailwind CSS', 'Responsive UI'],
    bio: 'Crafting intuitive, pixel-perfect user experiences, responsive layouts, modern design systems, and Figma conversions.',
    email: 'dharanitharan@devsphere.studio',
    phone: '',
    username: 'dharanitharan',
    password: 'Dharanitharan@2026',
    assignedProjectsCount: 0,
  },
  {
    id: 'team-4',
    name: 'Dharshan',
    role: 'Video Editor & Motion Designer',
    avatar: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    portfolioUrl: '',
    skills: ['Video Editing', 'Adobe Premiere Pro', 'After Effects', '4K Color Grading', 'Motion Graphics', 'Sound Design'],
    bio: 'High-production 4K video editing, commercial trailers, dynamic reels, color grading, and motion graphics.',
    email: 'dharshan@devsphere.studio',
    phone: '',
    username: 'dharshan',
    password: 'Dharshan@2026',
    assignedProjectsCount: 0,
  },
  {
    id: 'team-5',
    name: 'Swetha',
    role: 'Website Security Analyst',
    avatar: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    portfolioUrl: '',
    skills: ['Website Security', 'Cybersecurity', 'Code Auditing', 'OWASP Top 10', 'Data Protection', 'Zero Trust'],
    bio: 'Dedicated cybersecurity analyst ensuring zero vulnerabilities, secure authentication, and compliance.',
    email: 'swetha@devsphere.studio',
    phone: '',
    username: 'swetha',
    password: 'Swetha@2026',
    assignedProjectsCount: 0,
  },
  {
    id: 'team-6',
    name: 'Laksha Prasath',
    role: 'Frontend & Backend Developer',
    avatar: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    portfolioUrl: '',
    skills: ['Frontend Development', 'Backend Development', 'React', 'Node.js', 'PostgreSQL', 'REST APIs', 'Cloud Services'],
    bio: 'Building resilient backends, responsive user interfaces, and robust database architectures.',
    email: 'lakshaprasath@devsphere.studio',
    phone: '',
    username: 'lakshaprasath',
    password: 'LakshaPrasath@2026',
    assignedProjectsCount: 0,
  },
  {
    id: 'team-7',
    name: 'Balaji',
    role: 'Software Developer',
    avatar: '',
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    portfolioUrl: '',
    skills: ['Software Developer', 'Web Development', 'Full Stack', 'JavaScript', 'React', 'Node.js'],
    bio: 'Software developer dedicated to writing clean, maintainable code and building responsive digital solutions.',
    email: 'balaji@devsphere.studio',
    phone: '',
    username: 'balaji',
    password: 'Balaji@2026',
    assignedProjectsCount: 0,
  },
];

export const INITIAL_TEAM_TASKS: TeamTask[] = [];

export const DEFAULT_SITE_CONTENT: SiteContent = {
  heroHeadline: 'Hardware, Software &',
  heroHighlight: 'Video Editing Studio.',
  heroSubtext: 'Share your project idea with our dedicated in-house team. We engineer custom hardware solutions, scalable software applications, and 4K video edits — quoted transparently in ₹ INR.',
  bannerAnnouncement: 'Hardware, Software & Video Editing Studio',
  totalFreelancers: '7 Core Specialists',
  completedProjects: 'Custom ₹ INR Quotes',
  activeClients: 'Dedicated Support',
  techCategories: '3 Core Pillars',
  platformFeePercent: 0,
  studioName: 'ZeroWatts',
  studioTagline: 'Technologies',
  contactEmail: 'zerowatts26@gmail.com',
  contactPhone: '+91 93614 19837',
};

export const INITIAL_ADMIN_ACCOUNTS: AdminAccount[] = [
  {
    adminId: 'superadmin',
    name: 'Master Super Admin',
    email: 'superadmin@devsphere.studio',
    roleTitle: 'Studio Owner & Master Super Admin',
    avatar: '',
    accessLevel: 'Super Admin',
  },
];

export const INITIAL_LIVE_USERS: LiveUserSession[] = [];

export const INITIAL_USERS: User[] = [];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'cat-hw',
    name: 'Hardware Solutions',
    slug: 'hardware-solutions',
    description: 'Custom embedded systems, IoT devices, PCB prototyping, sensor integration, and end-to-end hardware engineering solutions.',
    icon: 'Cpu',
    projectCount: 30,
    freelancerCount: 7,
    avgHourlyRate: 0,
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'cat-1',
    name: 'Web Development',
    slug: 'web-development',
    description: 'Custom responsive web portals, landing pages, business websites, and scalable web applications.',
    icon: 'Globe',
    projectCount: 45,
    freelancerCount: 7,
    avgHourlyRate: 0,
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'cat-2',
    name: 'Full Stack Development',
    slug: 'full-stack-development',
    description: 'Complete end-to-end software development from frontend user interface to backend databases & cloud deployments.',
    icon: 'Layers',
    projectCount: 52,
    freelancerCount: 6,
    avgHourlyRate: 0,
    gradient: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'cat-3',
    name: 'Frontend Design & Development',
    slug: 'frontend-design',
    description: 'Modern Figma to code, responsive user interfaces, interactive animations, and sleek design systems.',
    icon: 'Layout',
    projectCount: 38,
    freelancerCount: 6,
    avgHourlyRate: 0,
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    id: 'cat-4',
    name: 'Backend Design & Development',
    slug: 'backend-development',
    description: 'Scalable RESTful & GraphQL APIs, secure database schemas, high-throughput microservices, and server management.',
    icon: 'Server',
    projectCount: 40,
    freelancerCount: 6,
    avgHourlyRate: 0,
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'cat-5',
    name: 'Cybersecurity',
    slug: 'cybersecurity',
    description: 'Penetration testing, vulnerability assessments, OWASP compliance, secure code audits, and data protection.',
    icon: 'ShieldCheck',
    projectCount: 28,
    freelancerCount: 6,
    avgHourlyRate: 0,
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    id: 'cat-6',
    name: 'Mobile App Development',
    slug: 'mobile-app-development',
    description: 'Native and cross-platform Android & iOS mobile applications using Flutter and React Native with smooth UX.',
    icon: 'Smartphone',
    projectCount: 34,
    freelancerCount: 6,
    avgHourlyRate: 0,
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'cat-7',
    name: 'Video Editing',
    slug: 'video-editing',
    description: 'High-quality 4K video editing, motion graphics, YouTube/Reels creation, color grading, and professional sound design.',
    icon: 'Video',
    projectCount: 62,
    freelancerCount: 6,
    avgHourlyRate: 0,
    gradient: 'from-violet-600 to-purple-800',
  },
];


export const INITIAL_PROJECTS: Project[] = [];

export const INITIAL_APPLICATIONS: ProjectApplication[] = [];

export const INITIAL_CONVERSATIONS: Conversation[] = [];

export const INITIAL_MESSAGES: Record<string, Message[]> = {};

export const INITIAL_TRANSACTIONS: Transaction[] = [];

export const INITIAL_REVIEWS: Review[] = [];

export const INITIAL_NOTIFICATIONS: Notification[] = [];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [];

export const INITIAL_PREVIOUS_PROJECTS: PreviousProject[] = [
  {
    id: 'prev-1',
    title: 'Friends Mobile',
    url: 'https://friendsmobile.co.in',
    category: 'E-Commerce & Mobile Store',
    description: 'Full-featured mobile retail & accessories storefront built with fast product browsing and mobile-first checkout.',
  },
  {
    id: 'prev-2',
    title: 'Karur Artist',
    url: 'https://karurartist.com',
    category: 'Creative Portfolio & Booking',
    description: 'Custom showcase website highlighting artwork, studio services, and direct client inquiries.',
  },
  {
    id: 'prev-3',
    title: 'Vinayaga Tiles',
    url: 'https://vinayagatiles.com',
    category: 'Business & Product Catalog',
    description: 'Modern tile & sanitaryware catalog website with clean product galleries and showroom contact integration.',
  },
];
