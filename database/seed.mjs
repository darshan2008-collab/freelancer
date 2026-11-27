import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const STORE_PATH = path.join(__dirname, 'store.json');

export function createDefaultDatabase() {
  return {
    meta: {
      name: 'DevSphere Studio Database',
      version: '1.0.0',
      currency: 'INR',
      updatedAt: new Date().toISOString(),
    },
    superAdmin: {
      id: 'user-superadmin-1',
      username: 'superadmin',
      email: 'superadmin@devsphere.studio',
      password: 'SuperAdmin@2026',
      name: 'Master Super Admin',
      roleTitle: 'Studio Owner & Master Super Admin',
    },
    clients: [
      {
        id: 'user-client-1',
        name: 'Arjun Mehta',
        email: 'sarah.jenkins@finedge.tech',
        password: 'Client@2026',
        role: 'client',
        company: 'Apex Hardware Pvt Ltd',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
        title: 'Founder / Project Owner',
        location: 'Chennai, India',
        rating: 4.95,
        spent: 145000,
        completedProjects: 4,
        verified: true,
        joinedDate: 'Jan 2026',
      },
    ],
    teamMembers: [
      {
        id: 'team-1',
        name: 'Darshan',
        role: 'Lead Full Stack Developer',
        username: 'darshan',
        password: 'Darshan@2026',
        avatar: '',
        githubUrl: 'https://github.com/darshan-dev',
        linkedinUrl: 'https://linkedin.com',
        portfolioUrl: 'https://devsphere.studio/team/darshan',
        skills: ['Lead Developer', 'Full Stack', 'Web Development', 'React', 'Next.js', 'Node.js', 'System Architecture'],
        bio: 'Lead architect specializing in full-stack engineering, scalable microservices, and end-to-end web platforms.',
        email: 'darshan@devsphere.studio',
        phone: '+91 98765 43210',
        assignedProjectsCount: 5,
      },
      {
        id: 'team-2',
        name: 'Nagul Shree',
        role: 'Website Security Specialist',
        username: 'nagulshree',
        password: 'NagulShree@2026',
        avatar: '',
        githubUrl: 'https://github.com/nagulshree-sec',
        linkedinUrl: 'https://linkedin.com',
        portfolioUrl: 'https://devsphere.studio/team/nagulshree',
        skills: ['Website Security', 'Cybersecurity', 'Penetration Testing', 'OWASP Top 10', 'Vulnerability Assessment'],
        bio: 'Specialized in hardening web platforms, security audits, vulnerability scanning, and threat prevention.',
        email: 'nagulshree@devsphere.studio',
        phone: '+91 98765 43211',
        assignedProjectsCount: 4,
      },
      {
        id: 'team-3',
        name: 'Dharanitharan',
        role: 'UI/UX Designer & Frontend Developer',
        username: 'dharanitharan',
        password: 'Dharanitharan@2026',
        avatar: '',
        githubUrl: 'https://github.com/dharanitharan-ui',
        linkedinUrl: 'https://linkedin.com',
        portfolioUrl: 'https://devsphere.studio/team/dharanitharan',
        skills: ['UI/UX Design', 'Frontend Development', 'Figma', 'React', 'Tailwind CSS', 'Responsive UI'],
        bio: 'Crafting intuitive, pixel-perfect user experiences, responsive layouts, modern design systems, and Figma conversions.',
        email: 'dharanitharan@devsphere.studio',
        phone: '+91 98765 43212',
        assignedProjectsCount: 6,
      },
      {
        id: 'team-4',
        name: 'Dharshan',
        role: 'Video Editor & Motion Designer',
        username: 'dharshan',
        password: 'Dharshan@2026',
        avatar: '',
        githubUrl: 'https://github.com/dharshan-media',
        linkedinUrl: 'https://linkedin.com',
        portfolioUrl: 'https://devsphere.studio/team/dharshan',
        skills: ['Video Editing', 'Adobe Premiere Pro', 'After Effects', '4K Color Grading', 'Motion Graphics', 'Sound Design'],
        bio: 'High-production 4K video editing, commercial trailers, dynamic reels, color grading, and motion graphics.',
        email: 'dharshan@devsphere.studio',
        phone: '+91 98765 43213',
        assignedProjectsCount: 7,
      },
      {
        id: 'team-5',
        name: 'Swetha',
        role: 'Website Security Analyst',
        username: 'swetha',
        password: 'Swetha@2026',
        avatar: '',
        githubUrl: 'https://github.com/swetha-sec',
        linkedinUrl: 'https://linkedin.com',
        portfolioUrl: 'https://devsphere.studio/team/swetha',
        skills: ['Website Security', 'Cybersecurity', 'Code Auditing', 'OWASP Top 10', 'Data Protection', 'Zero Trust'],
        bio: 'Dedicated cybersecurity analyst ensuring zero vulnerabilities, secure authentication, and compliance.',
        email: 'swetha@devsphere.studio',
        phone: '+91 98765 43214',
        assignedProjectsCount: 3,
      },
      {
        id: 'team-6',
        name: 'Laksha Prasath',
        role: 'Frontend & Backend Developer',
        username: 'lakshaprasath',
        password: 'LakshaPrasath@2026',
        avatar: '',
        githubUrl: 'https://github.com/lakshaprasath-dev',
        linkedinUrl: 'https://linkedin.com',
        portfolioUrl: 'https://devsphere.studio/team/lakshaprasath',
        skills: ['Frontend Development', 'Backend Development', 'React', 'Node.js', 'PostgreSQL', 'REST APIs', 'Cloud Services'],
        bio: 'Building resilient backends, responsive user interfaces, and robust database architectures.',
        email: 'lakshaprasath@devsphere.studio',
        phone: '+91 98765 43215',
        assignedProjectsCount: 5,
      },
      {
        id: 'team-7',
        name: 'Balaji',
        role: 'Software Developer',
        username: 'balaji',
        password: 'Balaji@2026',
        avatar: '',
        githubUrl: 'https://github.com/balaji-dev',
        linkedinUrl: 'https://linkedin.com',
        portfolioUrl: 'https://devsphere.studio/team/balaji',
        skills: ['Software Developer', 'Web Development', 'Full Stack', 'JavaScript', 'React', 'Node.js'],
        bio: 'Software developer dedicated to writing clean, maintainable code and building responsive digital solutions.',
        email: 'balaji@devsphere.studio',
        phone: '+91 98765 43216',
        assignedProjectsCount: 2,
      },
    ],
    serviceCategories: [
      { id: 'cat-hw', name: 'Hardware Solutions', slug: 'hardware-solutions', description: 'Custom embedded systems, IoT devices, PCB prototyping, sensor integration, and end-to-end hardware engineering solutions.', icon: 'Cpu', projectCount: 30, freelancerCount: 7, avgHourlyRate: 0, gradient: 'from-amber-500 to-orange-600' },
      { id: 'cat-1', name: 'Web Development', slug: 'web-development', description: 'Custom responsive web portals, landing pages, business websites, and scalable web applications.', icon: 'Globe', projectCount: 45, freelancerCount: 7, avgHourlyRate: 0, gradient: 'from-blue-500 to-indigo-600' },
      { id: 'cat-2', name: 'Full Stack Development', slug: 'full-stack-development', description: 'Complete end-to-end software development from frontend user interface to backend databases & cloud deployments.', icon: 'Layers', projectCount: 52, freelancerCount: 6, avgHourlyRate: 0, gradient: 'from-purple-500 to-indigo-600' },
      { id: 'cat-3', name: 'Frontend Design & Development', slug: 'frontend-design', description: 'Modern Figma to code, responsive user interfaces, interactive animations, and sleek design systems.', icon: 'Layout', projectCount: 38, freelancerCount: 6, avgHourlyRate: 0, gradient: 'from-pink-500 to-rose-600' },
      { id: 'cat-4', name: 'Backend Design & Development', slug: 'backend-development', description: 'Scalable RESTful & GraphQL APIs, secure database schemas, high-throughput microservices, and server management.', icon: 'Server', projectCount: 40, freelancerCount: 6, avgHourlyRate: 0, gradient: 'from-emerald-500 to-teal-600' },
      { id: 'cat-5', name: 'Cybersecurity', slug: 'cybersecurity', description: 'Penetration testing, vulnerability assessments, OWASP compliance, secure code audits, and data protection.', icon: 'ShieldCheck', projectCount: 28, freelancerCount: 6, avgHourlyRate: 0, gradient: 'from-amber-500 to-orange-600' },
      { id: 'cat-6', name: 'Mobile App Development', slug: 'mobile-app-development', description: 'Native and cross-platform Android & iOS mobile applications using Flutter and React Native with smooth UX.', icon: 'Smartphone', projectCount: 34, freelancerCount: 6, avgHourlyRate: 0, gradient: 'from-cyan-500 to-blue-600' },
      { id: 'cat-7', name: 'Video Editing', slug: 'video-editing', description: 'High-quality 4K video editing, motion graphics, YouTube/Reels creation, color grading, and professional sound design.', icon: 'Video', projectCount: 62, freelancerCount: 6, avgHourlyRate: 0, gradient: 'from-violet-600 to-purple-800' },
    ],
    projects: [],
    teamTasks: [],
    reviews: [],
    siteContent: {
      studioName: 'DevSphere',
      studioTagline: 'Tech & Creative Studio',
      heroHeadline: 'Hardware, Software &',
      heroHighlight: 'Video Editing Studio.',
      heroSubtext: 'Share your project idea with our dedicated in-house team. We engineer custom hardware solutions, scalable software applications, and 4K video edits — quoted transparently in ₹ INR.',
      bannerAnnouncement: 'Hardware, Software & Video Editing Studio',
      totalFreelancers: '7 Core Specialists',
      completedProjects: 'Custom ₹ INR Quotes',
      activeClients: 'Dedicated Support',
      techCategories: '3 Core Pillars',
      platformFeePercent: 0,
      contactEmail: 'studio@devsphere.studio',
      contactPhone: '+91 98765 43210',
    },
    liveUsers: [],
  };
}

export function seedDatabase(force = false) {
  if (!force && fs.existsSync(STORE_PATH)) {
    return JSON.parse(fs.readFileSync(STORE_PATH, 'utf8'));
  }
  const initial = createDefaultDatabase();
  fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
  return initial;
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename)) {
  const force = process.argv.includes('--force');
  seedDatabase(force);
  console.log(`Database seeded at ${STORE_PATH}`);
}
