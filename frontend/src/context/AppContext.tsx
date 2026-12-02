'use client';

import React, { createContext, useContext, useState } from 'react';
import {
  User,
  UserRole,
  Project,
  ProjectApplication,
  Contract,
  Conversation,
  Message,
  Review,
  Transaction,
  Notification,
  ServiceCategory,
  SiteContent,
  LiveUserSession,
  AdminAccount,
  TeamMember,
  TeamTask,
  PreviousProject
} from '@/types';
import {
  INITIAL_USERS,
  INITIAL_PROJECTS,
  SERVICE_CATEGORIES,
  INITIAL_APPLICATIONS,
  INITIAL_CONVERSATIONS,
  INITIAL_MESSAGES,
  INITIAL_TRANSACTIONS,
  INITIAL_REVIEWS,
  INITIAL_NOTIFICATIONS,
  DEFAULT_SITE_CONTENT,
  INITIAL_ADMIN_ACCOUNTS,
  INITIAL_LIVE_USERS,
  INITIAL_TEAM_MEMBERS,
  INITIAL_TEAM_TASKS,
  INITIAL_PREVIOUS_PROJECTS,
  SUPER_ADMIN_CREDENTIALS
} from '@/data/mockData';

interface AppContextType {
  currentUser: User;
  users: User[];
  projects: Project[];
  categories: ServiceCategory[];
  addServiceCategory: (cat: Omit<ServiceCategory, 'id' | 'slug' | 'projectCount' | 'freelancerCount' | 'avgHourlyRate'>) => ServiceCategory;
  updateServiceCategory: (id: string, updates: Partial<ServiceCategory>) => void;
  deleteServiceCategory: (id: string) => void;
  applications: ProjectApplication[];
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  activeConversationId: string;
  setActiveConversationId: (id: string) => void;
  transactions: Transaction[];
  reviews: Review[];
  notifications: Notification[];
  savedFreelancers: string[];
  savedProjects: string[];
  toggleSaveFreelancer: (id: string) => void;
  toggleSaveProject: (id: string) => void;

  // Site Content CMS (Admin controlled)
  siteContent: SiteContent;
  updateSiteContent: (newContent: Partial<SiteContent>) => void;

  // Live Users (Admin monitored)
  liveUsers: LiveUserSession[];
  refreshLiveUsers: () => void;
  recordActiveSession: (pathname: string) => void;

  // Admin accounts & Unified Single-Portal Auth
  adminAccounts: AdminAccount[];
  loginAdmin: (adminId: string, password?: string) => 'superadmin' | 'team' | false;
  loginClient: (email: string, password?: string) => boolean;
  registerClientAccount: (name: string, email: string, password: string, company?: string) => { success: boolean; error?: string };
  loginWithGoogleProfile: (profile: { name: string; email: string; avatar?: string }) => void;
  authenticateUnifiedLogin: (identifier: string, password: string) => 'superadmin' | 'team' | 'client' | 'wrong_password' | 'not_found';

  // Common Auth & Roles
  switchRole: (role: UserRole) => void;
  loginUser: (email: string, role?: UserRole) => boolean;
  signupUser: (userData: Partial<User>) => void;
  logoutUser: () => void;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'signup' | 'forgot';
  openAuthModal: (mode?: 'login' | 'signup' | 'forgot') => void;
  closeAuthModal: () => void;

  // Team Members (Admin managed & Publicly featured)
  teamMembers: TeamMember[];
  addTeamMember: (member: Omit<TeamMember, 'id'>) => TeamMember;
  updateTeamMember: (id: string, updates: Partial<TeamMember>) => void;
  deleteTeamMember: (id: string) => void;
  assignProjectToTeamMember: (projectId: string, memberId: string) => void;

  // Team Tasks (Super Admin -> Team Member Admins)
  teamTasks: TeamTask[];
  createTeamTask: (task: Omit<TeamTask, 'id' | 'createdAt' | 'status' | 'assignedBy'>) => TeamTask;
  updateTeamTask: (taskId: string, updates: Partial<TeamTask>) => void;
  deleteTeamTask: (taskId: string) => void;

  // Previous Done Projects (Super Admin Managed -> Shown on Main Page)
  previousProjects: PreviousProject[];
  addPreviousProject: (proj: Omit<PreviousProject, 'id'>) => PreviousProject;
  updatePreviousProject: (id: string, updates: Partial<PreviousProject>) => void;
  deletePreviousProject: (id: string) => void;

  // Actions
  createProject: (projectData: Omit<Project, 'id' | 'createdAt' | 'proposalsCount' | 'status'>) => Project;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  updateProjectStatus: (projectId: string, status: Project['status']) => void;
  applyForProject: (projectId: string, bidAmount: number, estimatedDays: number, coverLetter: string) => void;
  acceptApplication: (applicationId: string) => void;
  rejectApplication: (applicationId: string) => void;
  sendMessage: (conversationId: string, text: string, attachmentName?: string) => void;
  submitMilestoneWork: (projectId: string, milestoneId: string, deliverableNotes: string) => void;
  approveMilestone: (projectId: string, milestoneId: string) => void;
  addReview: (reviewData: Omit<Review, 'id' | 'date'>) => void;
  deleteReview: (id: string) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  unreadNotificationsCount: number;

  // Theme (Light: Yellow & White | Dark: Black & Yellow)
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const DEFAULT_GUEST_USER: User = {
  id: 'guest-client',
  name: 'Guest Client',
  email: 'guest@devsphere.studio',
  role: 'client',
  avatar: '',
  title: 'Client',
  company: '',
  bio: '',
  rating: 5.0,
  reviewsCount: 0,
  spent: 0,
  location: '',
  skills: [],
  experienceLevel: 'Expert',
  availability: 'Available Now',
  completedProjects: 0,
  activeProjects: 0,
  verified: false,
  joinedDate: 'Just now',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('nextzova_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore
    }
    return 'dark';
  });

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem('nextzova_theme', next);
      } catch {
        // ignore
      }
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next === 'dark');
        document.documentElement.style.colorScheme = next;
      }
      return next;
    });
  };
  const [currentUser, setCurrentUserState] = useState<User>(() => {
    try {
      const saved = localStorage.getItem('devsphere_current_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.id) {
          if (typeof parsed.avatar === 'string' && parsed.avatar.includes('unsplash.com')) {
            parsed.avatar = '';
          }
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return DEFAULT_GUEST_USER;
  });

  const setCurrentUser = (user: User) => {
    setCurrentUserState(user);
    try {
      localStorage.setItem('devsphere_current_user', JSON.stringify(user));
    } catch {
      // ignore
    }
  };

  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);

  // Service Categories CRUD (Persistent)
  const [categories, setCategories] = useState<ServiceCategory[]>(() => {
    try {
      const saved = localStorage.getItem('devsphere_service_categories');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return SERVICE_CATEGORIES;
  });

  const saveCategories = (cats: ServiceCategory[]) => {
    setCategories(cats);
    try {
      localStorage.setItem('devsphere_service_categories', JSON.stringify(cats));
    } catch {
      // ignore
    }
  };

  const addServiceCategory = (
    catData: Omit<ServiceCategory, 'id' | 'slug' | 'projectCount' | 'freelancerCount' | 'avgHourlyRate'>
  ): ServiceCategory => {
    const slug = catData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `service-${Date.now()}`;
    const newCat: ServiceCategory = {
      ...catData,
      id: `cat-${Date.now()}`,
      slug,
      projectCount: 0,
      freelancerCount: 7,
      avgHourlyRate: 0,
    };
    saveCategories([...categories, newCat]);
    return newCat;
  };

  const updateServiceCategory = (id: string, updates: Partial<ServiceCategory>) => {
    saveCategories(categories.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteServiceCategory = (id: string) => {
    saveCategories(categories.filter((c) => c.id !== id));
  };

  const [applications, setApplications] = useState<ProjectApplication[]>(INITIAL_APPLICATIONS);
  const [conversations, setConversations] = useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [messages, setMessages] = useState<Record<string, Message[]>>(INITIAL_MESSAGES);
  const [activeConversationId, setActiveConversationId] = useState<string>('conv-1');
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('devsphere_client_reviews');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Clean out any old fake reviews
        const clean = parsed.filter(
          (r: Review) =>
            r.authorName !== 'Sarah Jenkins' &&
            r.targetName !== 'Alex Rivera' &&
            !r.authorAvatar?.includes('unsplash')
        );
        if (clean.length !== parsed.length) {
          localStorage.setItem('devsphere_client_reviews', JSON.stringify(clean));
        }
        return clean;
      }
    } catch {
      // ignore
    }
    return INITIAL_REVIEWS;
  });

  const saveReviews = (newRevs: Review[]) => {
    setReviews(newRevs);
    try {
      localStorage.setItem('devsphere_client_reviews', JSON.stringify(newRevs));
    } catch {
      // ignore
    }
  };
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [savedFreelancers, setSavedFreelancers] = useState<string[]>([]);
  const [savedProjects, setSavedProjects] = useState<string[]>([]);

  // CMS Site Content state (Persistent)
  const [siteContent, setSiteContent] = useState<SiteContent>(() => {
    try {
      const saved = localStorage.getItem('devsphere_site_content');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.studioName === 'DevSphere' || parsed.studioName === 'NEXTERA' || parsed.studioName === 'NEXTZOVA') {
          parsed.studioName = 'ZeroWatts';
          parsed.studioTagline = 'Technologies';
        }
        return { ...DEFAULT_SITE_CONTENT, ...parsed };
      }
    } catch {
      // ignore
    }
    return DEFAULT_SITE_CONTENT;
  });

  // Live Users state
  const [liveUsers, setLiveUsers] = useState<LiveUserSession[]>(INITIAL_LIVE_USERS);
  const [adminAccounts] = useState<AdminAccount[]>(INITIAL_ADMIN_ACCOUNTS);

  // Team Members state (Persistent & preserves avatars while ensuring username/password defaults)
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    try {
      const saved = localStorage.getItem('devsphere_team_members');
      if (saved) {
        const parsed = JSON.parse(saved) as TeamMember[];
        if (parsed.length > 0 && (!parsed.some((m) => m.name === 'Dharanitharan') || !parsed.some((m) => m.name === 'Laksha Prasath') || !parsed.some((m) => m.name === 'Balaji'))) {
          localStorage.setItem('devsphere_team_members', JSON.stringify(INITIAL_TEAM_MEMBERS));
          return INITIAL_TEAM_MEMBERS;
        }
        // Merge missing credentials onto saved members
        const merged = parsed.map((m) => {
          const fallback = INITIAL_TEAM_MEMBERS.find((im) => im.id === m.id || im.name.toLowerCase() === m.name.toLowerCase());
          const autoUser = m.name.toLowerCase().replace(/[^a-z0-9]/g, '');
          const autoPass = `${m.name.replace(/[^a-zA-Z0-9]/g, '')}@2026`;
          return {
            ...m,
            username: m.username || fallback?.username || autoUser,
            password: m.password || fallback?.password || autoPass,
            portfolioUrl: m.portfolioUrl || fallback?.portfolioUrl || 'https://devsphere.studio',
          };
        });
        return merged;
      }
    } catch {
      // ignore
    }
    return INITIAL_TEAM_MEMBERS;
  });

  const saveTeamMembers = (members: TeamMember[]) => {
    setTeamMembers(members);
    try {
      localStorage.setItem('devsphere_team_members', JSON.stringify(members));
    } catch {
      // ignore
    }
  };

  const addTeamMember = (memberData: Omit<TeamMember, 'id'>): TeamMember => {
    const cleanSlug = memberData.name.toLowerCase().replace(/[^a-z0-9]/g, '') || `member${Date.now()}`;
    const cleanPassPrefix = memberData.name.replace(/[^a-zA-Z0-9]/g, '') || 'Member';
    const newMember: TeamMember = {
      ...memberData,
      id: `team-${Date.now()}`,
      username: memberData.username?.trim() || cleanSlug,
      password: memberData.password?.trim() || `${cleanPassPrefix}@2026`,
      assignedProjectsCount: 0,
    };
    const updated = [newMember, ...teamMembers];
    saveTeamMembers(updated);
    return newMember;
  };

  const updateTeamMember = (id: string, updates: Partial<TeamMember>) => {
    const updated = teamMembers.map((m) => (m.id === id ? { ...m, ...updates } : m));
    saveTeamMembers(updated);
  };

  const deleteTeamMember = (id: string) => {
    const updated = teamMembers.filter((m) => m.id !== id);
    saveTeamMembers(updated);
  };

  // Team Tasks (Assigned by Super Admin -> Team Member Admins)
  const [teamTasks, setTeamTasks] = useState<TeamTask[]>(() => {
    try {
      const saved = localStorage.getItem('devsphere_team_tasks');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_TEAM_TASKS;
  });

  const saveTeamTasks = (tasks: TeamTask[]) => {
    setTeamTasks(tasks);
    try {
      localStorage.setItem('devsphere_team_tasks', JSON.stringify(tasks));
    } catch {
      // ignore
    }
  };

  const createTeamTask = (taskData: Omit<TeamTask, 'id' | 'createdAt' | 'status' | 'assignedBy'>): TeamTask => {
    const newTask: TeamTask = {
      ...taskData,
      id: `task-${Date.now()}`,
      status: 'Pending',
      assignedBy: currentUser.name || 'Master Super Admin',
      createdAt: 'Just now',
    };
    saveTeamTasks([newTask, ...teamTasks]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        userId: currentUser.id,
        type: 'milestone',
        title: 'Task Assigned to Team Admin',
        message: `"${newTask.title}" assigned to ${newTask.assignedToName} (Priority: ${newTask.priority}).`,
        read: false,
        createdAt: 'Just now',
      },
      ...prev,
    ]);
    return newTask;
  };

  const updateTeamTask = (taskId: string, updates: Partial<TeamTask>) => {
    saveTeamTasks(teamTasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)));
  };

  const deleteTeamTask = (taskId: string) => {
    saveTeamTasks(teamTasks.filter((t) => t.id !== taskId));
  };

  const assignProjectToTeamMember = (projectId: string, memberId: string) => {
    const member = teamMembers.find((m) => m.id === memberId);
    if (!member) return;

    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              assignedTeamMemberId: member.id,
              assignedTeamMemberName: member.name,
              assignedTeamMemberAvatar: member.avatar,
              status: p.status === 'Pending' ? 'In Progress' : p.status,
            }
          : p
      )
    );

    updateTeamMember(memberId, {
      assignedProjectsCount: (member.assignedProjectsCount || 0) + 1,
    });

    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        userId: currentUser.id,
        type: 'hire',
        title: 'Project Assigned',
        message: `Project #${projectId} assigned to ${member.name} (${member.role}).`,
        read: false,
        createdAt: 'Just now',
      },
      ...prev,
    ]);
  };

  // Auth modal state
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | 'forgot'>('login');

  const openAuthModal = (mode: 'login' | 'signup' | 'forgot' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => setIsAuthModalOpen(false);

  // CMS update function (Persistent)
  const updateSiteContent = (newContent: Partial<SiteContent>) => {
    setSiteContent(prev => {
      const updated = { ...prev, ...newContent };
      try {
        localStorage.setItem('devsphere_site_content', JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });

    // Notification to admin
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        userId: currentUser.id,
        type: 'message',
        title: 'Website Content Updated',
        message: 'Public website customization settings saved and published live.',
        read: false,
        createdAt: 'Just now'
      },
      ...prev
    ]);
  };

  // Refresh live users
  const refreshLiveUsers = () => {
    const locations = ['Chennai, IN', 'Coimbatore, IN', 'Bengaluru, IN', 'Hyderabad, IN', 'Mumbai, IN', 'Madurai, IN', 'Kochi, IN'];
    const pages = ['/', '/categories', '/projects/new', '/dashboard/client', '/dashboard/team'];
    const newVisitor: LiveUserSession = {
      id: `live-${Date.now()}`,
      name: `Visitor #${Math.floor(Math.random() * 900 + 100)}`,
      role: 'visitor',
      location: locations[Math.floor(Math.random() * locations.length)],
      ip: `103.45.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
      currentPage: pages[Math.floor(Math.random() * pages.length)],
      device: 'Chrome / Desktop',
      connectedAt: 'Just now',
      status: 'active'
    };
    setLiveUsers(prev => [newVisitor, ...prev.slice(0, 9)]);
  };

  const recordActiveSession = (pathname: string) => {
    setLiveUsers(prev => {
      const mySessionId = 'live-current-browser';
      const label = currentUser.isSuperAdmin
        ? `${currentUser.name} (You - Super Admin)`
        : currentUser.teamMemberId
        ? `${currentUser.name} (Team Admin)`
        : `${currentUser.name} (Current Browser)`;
      const existingIdx = prev.findIndex(s => s.id === mySessionId);
      const updatedSession: LiveUserSession = {
        id: mySessionId,
        name: label,
        role: currentUser.role,
        location: currentUser.location || 'India',
        ip: '127.0.0.1 (Live)',
        currentPage: pathname || '/',
        device: 'Current Active Session',
        connectedAt: 'Just now',
        status: 'active'
      };
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx] = updatedSession;
        return copy;
      }
      return [updatedSession, ...prev];
    });
  };

  // Unified Single Portal Admin Login (1 Super Admin + Team Member Admins)
  const loginAdmin = (adminId: string, password?: string): 'superadmin' | 'team' | false => {
    const identifier = adminId.trim().toLowerCase();
    const pass = (password || '').trim();

    // 1. Check Single Master Super Admin credentials
    const isSuperIdentifier =
      identifier === SUPER_ADMIN_CREDENTIALS.username.toLowerCase() ||
      identifier === SUPER_ADMIN_CREDENTIALS.email.toLowerCase();

    if (isSuperIdentifier && pass === SUPER_ADMIN_CREDENTIALS.password) {
      const superUser: User = {
        id: 'user-superadmin-1',
        name: SUPER_ADMIN_CREDENTIALS.name,
        email: SUPER_ADMIN_CREDENTIALS.email,
        role: 'admin',
        avatar: INITIAL_ADMIN_ACCOUNTS[0]?.avatar || '',
        title: SUPER_ADMIN_CREDENTIALS.roleTitle,
        bio: 'Single Master Super Admin overseeing service cards, team roster, client orders, tasks, and website CMS.',
        rating: 5.0,
        reviewsCount: 0,
        location: 'Tamil Nadu, IN',
        skills: ['Super Admin', 'Operations', 'CMS', 'Team Management'],
        experienceLevel: 'Lead Architect',
        availability: 'Full-time',
        completedProjects: 0,
        activeProjects: 0,
        verified: true,
        joinedDate: 'Founder',
        adminId: SUPER_ADMIN_CREDENTIALS.username,
        isSuperAdmin: true,
      };
      setCurrentUser(superUser);
      setIsAuthModalOpen(false);
      return 'superadmin';
    }

    // 2. Check Core Team Member Admin credentials
    const memberMatch = teamMembers.find((m) => {
      const uname = (m.username || m.name.toLowerCase().replace(/[^a-z0-9]/g, '')).toLowerCase();
      const memEmail = (m.email || '').toLowerCase();
      return (identifier === uname || (memEmail && identifier === memEmail)) && pass === (m.password || '');
    });

    if (memberMatch) {
      const teamAdminUser: User = {
        id: `user-${memberMatch.id}`,
        name: memberMatch.name,
        email: memberMatch.email || `${memberMatch.username}@devsphere.studio`,
        role: 'admin',
        avatar: memberMatch.avatar || '',
        title: memberMatch.role,
        bio: memberMatch.bio || memberMatch.role,
        rating: 5.0,
        reviewsCount: 0,
        location: 'Tamil Nadu, IN',
        skills: memberMatch.skills,
        experienceLevel: 'Expert',
        availability: 'Available Now',
        completedProjects: memberMatch.assignedProjectsCount || 0,
        activeProjects: memberMatch.assignedProjectsCount || 0,
        verified: true,
        joinedDate: 'Core Team',
        githubUrl: memberMatch.githubUrl,
        portfolioUrl: memberMatch.portfolioUrl,
        adminId: memberMatch.username,
        isSuperAdmin: false,
        teamMemberId: memberMatch.id,
      };
      setCurrentUser(teamAdminUser);
      setIsAuthModalOpen(false);
      return 'team';
    }

    return false;
  };

  // Persistent Registered Client Accounts (Email + Password)
  const [registeredClients, setRegisteredClients] = useState<Array<{ email: string; password: string; user: User }>>(() => {
    try {
      const saved = localStorage.getItem('devsphere_client_accounts');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const registerClientAccount = (
    name: string,
    email: string,
    password: string,
    company?: string
  ): { success: boolean; error?: string } => {
    const cleanEmail = email.trim().toLowerCase();
    const alreadyExists = registeredClients.some((c) => c.email.toLowerCase() === cleanEmail);
    if (alreadyExists) {
      return { success: false, error: 'An account with this email already exists. Please Sign In.' };
    }

    const newUser: User = {
      id: `client-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      role: 'client',
      avatar: '',
      title: 'Project Client',
      company: company?.trim() || 'Independent Client',
      bio: 'Studio client placing hardware, software & video editing projects.',
      rating: 5.0,
      reviewsCount: 0,
      spent: 0,
      location: 'India',
      skills: [],
      experienceLevel: 'Expert',
      availability: 'Available Now',
      completedProjects: 0,
      activeProjects: 0,
      verified: true,
      joinedDate: 'Just now',
    };

    const updated = [{ email: cleanEmail, password, user: newUser }, ...registeredClients];
    setRegisteredClients(updated);
    try {
      localStorage.setItem('devsphere_client_accounts', JSON.stringify(updated));
    } catch {
      // ignore
    }
    setUsers((prev) => [newUser, ...prev]);
    return { success: true };
  };

  const loginWithGoogleProfile = (profile: { name: string; email: string; avatar?: string }) => {
    const cleanEmail = profile.email.trim().toLowerCase();
    const existing = registeredClients.find((c) => c.email.toLowerCase() === cleanEmail);
    if (existing) {
      const updatedUser: User = {
        ...existing.user,
        name: profile.name || existing.user.name,
        avatar: profile.avatar || existing.user.avatar,
      };
      setCurrentUser(updatedUser);
      setIsAuthModalOpen(false);
      return;
    }

    const googleUser: User = {
      id: `client-${Date.now()}`,
      name: profile.name || cleanEmail.split('@')[0],
      email: profile.email.trim(),
      role: 'client',
      avatar: profile.avatar || '',
      title: 'Project Client',
      company: 'Google Verified Client',
      bio: 'Studio client placing hardware, software & video editing projects.',
      rating: 5.0,
      reviewsCount: 0,
      spent: 0,
      location: 'India',
      skills: [],
      experienceLevel: 'Expert',
      availability: 'Available Now',
      completedProjects: 0,
      activeProjects: 0,
      verified: true,
      joinedDate: 'Just now',
    };

    const updated = [{ email: cleanEmail, password: '', user: googleUser }, ...registeredClients];
    setRegisteredClients(updated);
    try {
      localStorage.setItem('devsphere_client_accounts', JSON.stringify(updated));
    } catch {
      // ignore
    }
    setUsers((prev) => [googleUser, ...prev]);
    setCurrentUser(googleUser);
    setIsAuthModalOpen(false);
  };

  const authenticateUnifiedLogin = (
    identifier: string,
    password: string
  ): 'superadmin' | 'team' | 'client' | 'wrong_password' | 'not_found' => {
    const cleanId = identifier.trim().toLowerCase();
    const pass = password.trim();

    // 1. Check Super Admin or Team Admin
    const adminResult = loginAdmin(cleanId, pass);
    if (adminResult === 'superadmin' || adminResult === 'team') {
      return adminResult;
    }

    // Check if identifier belongs to Super Admin or a Team Admin (so wrong password gives accurate feedback)
    const isKnownAdminId =
      cleanId === SUPER_ADMIN_CREDENTIALS.username.toLowerCase() ||
      cleanId === SUPER_ADMIN_CREDENTIALS.email.toLowerCase() ||
      teamMembers.some(
        (m) =>
          cleanId === (m.username || m.name.toLowerCase().replace(/[^a-z0-9]/g, '')).toLowerCase() ||
          (m.email && cleanId === m.email.toLowerCase())
      );
    if (isKnownAdminId) {
      return 'wrong_password';
    }

    // 2. Check Signed-up Client Accounts
    const regClient = registeredClients.find((c) => c.email.toLowerCase() === cleanId);
    if (regClient) {
      if (regClient.password === pass || regClient.password === password) {
        setCurrentUser(regClient.user);
        setIsAuthModalOpen(false);
        return 'client';
      }
      return 'wrong_password';
    }

    // 3. Check built-in default client account (e.g. sarah.jenkins@finedge.tech)
    const existingClient = users.find((u) => u.role === 'client' && u.email.toLowerCase() === cleanId);
    if (existingClient) {
      setCurrentUser(existingClient);
      setIsAuthModalOpen(false);
      return 'client';
    }

    return 'not_found';
  };

  // Dedicated Client Login
  const loginClient = (email: string, password?: string): boolean => {
    const clientUser = users.find(u => u.role === 'client' && u.email.toLowerCase() === email.toLowerCase()) ||
      users.find(u => u.role === 'client') ||
      DEFAULT_GUEST_USER;

    setCurrentUser(clientUser);
    setIsAuthModalOpen(false);
    return true;
  };

  const switchRole = (role: UserRole) => {
    const target = users.find(u => u.role === role);
    if (target) {
      setCurrentUser(target);
    }
  };

  const loginUser = (email: string, role?: UserRole): boolean => {
    let user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user && role) {
      user = users.find(u => u.role === role);
    }
    if (user) {
      setCurrentUser(user);
      setIsAuthModalOpen(false);
      return true;
    }
    if (users.length > 0) {
      setCurrentUser(users[0]);
      setIsAuthModalOpen(false);
      return true;
    }
    return false;
  };

  const signupUser = (userData: Partial<User>) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: userData.name || 'New Member',
      email: userData.email || `user${Date.now()}@example.com`,
      role: userData.role || 'freelancer',
      avatar: userData.avatar || '',
      title: userData.title || (userData.role === 'freelancer' ? 'Software Engineer' : 'Founder / Project Owner'),
      company: userData.company || (userData.role === 'client' ? 'Innovation Labs' : undefined),
      bio: userData.bio || 'Excited to be part of the DevSphere technology network.',
      rating: 5.0,
      reviewsCount: 0,
      hourlyRate: userData.role === 'freelancer' ? (userData.hourlyRate || 75) : undefined,
      earnings: 0,
      spent: 0,
      location: userData.location || 'San Francisco, CA',
      skills: userData.skills && userData.skills.length > 0 ? userData.skills : ['TypeScript', 'Next.js', 'Python'],
      experienceLevel: userData.experienceLevel || 'Expert',
      availability: 'Available Now',
      completedProjects: 0,
      activeProjects: 0,
      verified: true,
      joinedDate: 'Just now'
    };

    setUsers(prev => [newUser, ...prev]);
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        userId: newUser.id,
        type: 'message',
        title: 'Welcome to DevSphere!',
        message: `Welcome aboard ${newUser.name}. Your account as a ${newUser.role} is fully active.`,
        read: false,
        createdAt: 'Just now'
      },
      ...prev
    ]);
  };

  const logoutUser = () => {
    setCurrentUserState(DEFAULT_GUEST_USER);
    try {
      localStorage.removeItem('devsphere_current_user');
    } catch {
      // ignore
    }
  };

  const toggleSaveFreelancer = (id: string) => {
    setSavedFreelancers(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSaveProject = (id: string) => {
    setSavedProjects(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  // When Client creates a project, it's also registered as an Order that immediately appears in the Admin Dashboard!
  const createProject = (projectData: Omit<Project, 'id' | 'createdAt' | 'proposalsCount' | 'status'>): Project => {
    const newProject: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
      status: 'Pending',
      proposalsCount: 0,
      createdAt: 'Just now',
      clientId: currentUser.id,
      clientName: currentUser.name,
      clientAvatar: currentUser.avatar,
      clientCompany: currentUser.company || 'Enterprise Partner',
      clientRating: currentUser.rating,
      clientSpent: currentUser.spent || 50000,
    };

    setProjects(prev => [newProject, ...prev]);

    // Notify client
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        userId: currentUser.id,
        type: 'application',
        title: 'Order / Project Created',
        message: `Your project order "${newProject.title}" has been submitted and is sent to the Admin Panel for review.`,
        read: false,
        createdAt: 'Just now',
        link: `/projects/${newProject.id}`
      },
      ...prev
    ]);

    // Also add to transactions ledger as pending escrow
    const newTx: Transaction = {
      id: `tx-ord-${Date.now()}`,
      invoiceNumber: `ORD-${Date.now().toString().slice(-6)}`,
      date: 'Just now',
      amount: newProject.minBudget,
      platformFee: Math.round(newProject.minBudget * (siteContent.platformFeePercent / 100)),
      netAmount: Math.round(newProject.minBudget * (1 - siteContent.platformFeePercent / 100)),
      type: 'deposit',
      status: 'processing',
      description: `Project Order Escrow: ${newProject.title}`,
      recipientOrPayer: currentUser.company || currentUser.name
    };
    setTransactions(prev => [newTx, ...prev]);

    return newProject;
  };

  const updateProject = (projectId: string, updates: Partial<Project>) => {
    setProjects(prev =>
      prev.map(p => (p.id === projectId ? { ...p, ...updates } : p))
    );
  };

  const updateProjectStatus = (projectId: string, status: Project['status']) => {
    setProjects(prev =>
      prev.map(p => (p.id === projectId ? { ...p, status } : p))
    );
  };

  const applyForProject = (projectId: string, bidAmount: number, estimatedDays: number, coverLetter: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    const newApp: ProjectApplication = {
      id: `app-${Date.now()}`,
      projectId,
      projectTitle: project.title,
      freelancerId: currentUser.id,
      freelancerName: currentUser.name,
      freelancerAvatar: currentUser.avatar,
      freelancerTitle: currentUser.title,
      freelancerRating: currentUser.rating,
      bidAmount,
      estimatedDays,
      coverLetter,
      submittedAt: 'Just now',
      status: 'pending'
    };

    setApplications(prev => [newApp, ...prev]);

    setProjects(prev =>
      prev.map(p => (p.id === projectId ? { ...p, proposalsCount: p.proposalsCount + 1 } : p))
    );

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        userId: currentUser.id,
        type: 'application',
        title: 'Proposal Submitted',
        message: `Your proposal for "${project.title}" was submitted successfully.`,
        read: false,
        createdAt: 'Just now',
        link: '/dashboard/applications'
      },
      ...prev
    ]);
  };

  const acceptApplication = (applicationId: string) => {
    const app = applications.find(a => a.id === applicationId);
    if (!app) return;

    setApplications(prev =>
      prev.map(a => (a.id === applicationId ? { ...a, status: 'accepted' } : a))
    );

    setProjects(prev =>
      prev.map(p =>
        p.id === app.projectId
          ? {
              ...p,
              status: 'In Progress',
              selectedFreelancerId: app.freelancerId,
              progressPercent: 10,
              milestones: p.milestones || [
                {
                  id: `m-init-${Date.now()}`,
                  title: 'Core Architecture & Project Kickoff',
                  description: 'Initial repository setup, architecture documentation, and schema design.',
                  amount: Math.round(app.bidAmount * 0.4),
                  dueDate: 'In 7 days',
                  status: 'in_progress'
                },
                {
                  id: `m-final-${Date.now()}`,
                  title: 'Implementation & Final Handover',
                  description: 'Complete deliverables, integration testing, and production deployment.',
                  amount: Math.round(app.bidAmount * 0.6),
                  dueDate: 'In 20 days',
                  status: 'pending'
                }
              ]
            }
          : p
      )
    );

    const existingConv = conversations.find(c => c.participantId === app.freelancerId);
    if (!existingConv) {
      const newConvId = `conv-${Date.now()}`;
      setConversations(prev => [
        {
          id: newConvId,
          participantId: app.freelancerId,
          participantName: app.freelancerName,
          participantAvatar: app.freelancerAvatar,
          participantTitle: app.freelancerTitle,
          participantRole: 'freelancer',
          isOnline: true,
          lastMessage: `Congratulations! Your proposal for "${app.projectTitle}" has been accepted.`,
          lastMessageTimestamp: 'Just now',
          unreadCount: 0
        },
        ...prev
      ]);
      setMessages(prev => ({
        ...prev,
        [newConvId]: [
          {
            id: `msg-${Date.now()}`,
            conversationId: newConvId,
            senderId: currentUser.id,
            senderName: currentUser.name,
            senderAvatar: currentUser.avatar,
            text: `Hi ${app.freelancerName}! We have accepted your proposal for "${app.projectTitle}". Excited to work with you!`,
            timestamp: 'Just now',
            isRead: true
          }
        ]
      }));
    }

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        userId: currentUser.id,
        type: 'hire',
        title: 'Freelancer Hired!',
        message: `You hired ${app.freelancerName} for "${app.projectTitle}".`,
        read: false,
        createdAt: 'Just now'
      },
      ...prev
    ]);
  };

  const rejectApplication = (applicationId: string) => {
    setApplications(prev =>
      prev.map(a => (a.id === applicationId ? { ...a, status: 'rejected' } : a))
    );
  };

  const sendMessage = (conversationId: string, text: string, attachmentName?: string) => {
    if (!text.trim() && !attachmentName) return;

    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId: currentUser.id,
      senderName: currentUser.name,
      senderAvatar: currentUser.avatar,
      text,
      attachmentName,
      attachmentSize: attachmentName ? '1.8 MB' : undefined,
      timestamp: 'Just now',
      isRead: true
    };

    setMessages(prev => ({
      ...prev,
      [conversationId]: [...(prev[conversationId] || []), newMsg]
    }));

    setConversations(prev =>
      prev.map(c =>
        c.id === conversationId
          ? {
              ...c,
              lastMessage: text || `Sent an attachment: ${attachmentName}`,
              lastMessageTimestamp: 'Just now'
            }
          : c
      )
    );

    setTimeout(() => {
      const replies = [
        "Received! I'll review this and send an update shortly.",
        "Thanks for the details! Everything is on track for the current milestone.",
        "Looks great to me. I'm running the automated tests right now.",
        "Got it! Let me know if you need any adjustments in the PR."
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      const targetConv = conversations.find(c => c.id === conversationId);

      const replyMsg: Message = {
        id: `msg-${Date.now() + 1}`,
        conversationId,
        senderId: targetConv ? targetConv.participantId : 'user-system',
        senderName: targetConv ? targetConv.participantName : 'Partner',
        senderAvatar: targetConv ? targetConv.participantAvatar : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
        text: randomReply,
        timestamp: 'Just now',
        isRead: false
      };

      setMessages(prev => ({
        ...prev,
        [conversationId]: [...(prev[conversationId] || []), replyMsg]
      }));

      setConversations(prev =>
        prev.map(c =>
          c.id === conversationId
            ? {
                ...c,
                lastMessage: randomReply,
                lastMessageTimestamp: 'Just now',
                unreadCount: c.unreadCount + 1
              }
            : c
        )
      );
    }, 1800);
  };

  const submitMilestoneWork = (projectId: string, milestoneId: string, deliverableNotes: string) => {
    setProjects(prev =>
      prev.map(p => {
        if (p.id !== projectId) return p;
        const updatedMilestones = p.milestones?.map(m =>
          m.id === milestoneId ? { ...m, status: 'submitted' as const } : m
        );
        return {
          ...p,
          status: 'Under Review',
          milestones: updatedMilestones
        };
      })
    );

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        userId: currentUser.id,
        type: 'milestone',
        title: 'Milestone Work Submitted',
        message: `Milestone deliverable submitted for review: "${deliverableNotes}"`,
        read: false,
        createdAt: 'Just now'
      },
      ...prev
    ]);
  };

  const approveMilestone = (projectId: string, milestoneId: string) => {
    let milestoneAmount = 0;
    let milestoneTitle = '';

    setProjects(prev =>
      prev.map(p => {
        if (p.id !== projectId) return p;
        const updatedMilestones = p.milestones?.map(m => {
          if (m.id === milestoneId) {
            milestoneAmount = m.amount;
            milestoneTitle = m.title;
            return { ...m, status: 'approved' as const };
          }
          return m;
        });

        const allApproved = updatedMilestones?.every(m => m.status === 'approved');

        return {
          ...p,
          status: allApproved ? 'Completed' : 'In Progress',
          progressPercent: allApproved ? 100 : Math.min((p.progressPercent || 50) + 30, 95),
          milestones: updatedMilestones
        };
      })
    );

    if (milestoneAmount > 0) {
      const fee = Math.round(milestoneAmount * (siteContent.platformFeePercent / 100));
      const newTx: Transaction = {
        id: `tx-${Date.now()}`,
        invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
        date: 'Just now',
        amount: milestoneAmount,
        platformFee: fee,
        netAmount: milestoneAmount - fee,
        type: 'milestone_release',
        status: 'completed',
        description: `Milestone Approved: ${milestoneTitle}`,
        recipientOrPayer: 'Alex Rivera'
      };
      setTransactions(prev => [newTx, ...prev]);
    }

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        userId: currentUser.id,
        type: 'payment',
        title: 'Milestone Approved & Paid',
        message: `Payment of ₹${milestoneAmount.toLocaleString('en-IN')} has been released.`,
        read: false,
        createdAt: 'Just now'
      },
      ...prev
    ]);
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: 'Just now'
    };
    saveReviews([newRev, ...reviews]);

    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        userId: currentUser.id,
        type: 'review',
        title: 'Review Submitted',
        message: `You rated ${reviewData.targetName} with ${reviewData.rating} stars.`,
        read: false,
        createdAt: 'Just now'
      },
      ...prev
    ]);
  };

  const deleteReview = (id: string) => {
    saveReviews(reviews.filter(r => r.id !== id));
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  // Previous Done Projects (Super Admin Managed -> Shown on Main Page)
  const [previousProjects, setPreviousProjects] = useState<PreviousProject[]>(() => {
    try {
      const saved = localStorage.getItem('nextzova_previous_projects');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return INITIAL_PREVIOUS_PROJECTS;
  });

  const savePreviousProjects = (list: PreviousProject[]) => {
    setPreviousProjects(list);
    try {
      localStorage.setItem('nextzova_previous_projects', JSON.stringify(list));
    } catch {
      // ignore
    }
  };

  const addPreviousProject = (projData: Omit<PreviousProject, 'id'>): PreviousProject => {
    const rawUrl = projData.url.trim();
    const normalizedUrl = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    const newProj: PreviousProject = {
      ...projData,
      url: normalizedUrl,
      id: `prev-${Date.now()}`,
      createdAt: 'Just now',
    };
    savePreviousProjects([newProj, ...previousProjects]);
    return newProj;
  };

  const updatePreviousProject = (id: string, updates: Partial<PreviousProject>) => {
    const nextUpdates = { ...updates };
    if (nextUpdates.url) {
      const rawUrl = nextUpdates.url.trim();
      nextUpdates.url = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    }
    savePreviousProjects(
      previousProjects.map((p) => (p.id === id ? { ...p, ...nextUpdates } : p))
    );
  };

  const deletePreviousProject = (id: string) => {
    savePreviousProjects(previousProjects.filter((p) => p.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        projects,
        categories,
        addServiceCategory,
        updateServiceCategory,
        deleteServiceCategory,
        applications,
        conversations,
        messages,
        activeConversationId,
        setActiveConversationId,
        transactions,
        reviews,
        notifications,
        savedFreelancers,
        savedProjects,
        toggleSaveFreelancer,
        toggleSaveProject,
        teamMembers,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember,
        assignProjectToTeamMember,
        teamTasks,
        createTeamTask,
        updateTeamTask,
        deleteTeamTask,
        previousProjects,
        addPreviousProject,
        updatePreviousProject,
        deletePreviousProject,
        siteContent,
        updateSiteContent,
        liveUsers,
        refreshLiveUsers,
        recordActiveSession,
        adminAccounts,
        loginAdmin,
        loginClient,
        registerClientAccount,
        loginWithGoogleProfile,
        authenticateUnifiedLogin,
        switchRole,
        loginUser,
        signupUser,
        logoutUser,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        createProject,
        updateProject,
        updateProjectStatus,
        applyForProject,
        acceptApplication,
        rejectApplication,
        sendMessage,
        submitMilestoneWork,
        approveMilestone,
        addReview,
        deleteReview,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        unreadNotificationsCount,
        theme,
        toggleTheme
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
