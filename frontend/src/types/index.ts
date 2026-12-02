export type UserRole = 'freelancer' | 'client' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  title: string;
  company?: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  hourlyRate?: number;
  earnings?: number;
  spent?: number;
  location: string;
  skills: string[];
  experienceLevel: 'Entry' | 'Intermediate' | 'Expert' | 'Lead Architect';
  availability: 'Full-time' | 'Part-time' | 'Contract' | 'Available Now';
  completedProjects: number;
  activeProjects: number;
  verified: boolean;
  joinedDate: string;
  githubUrl?: string;
  portfolioUrl?: string;
  adminId?: string;
  isSuperAdmin?: boolean;
  teamMemberId?: string;
}

export interface SiteContent {
  heroHeadline: string;
  heroHighlight: string;
  heroSubtext: string;
  bannerAnnouncement: string;
  totalFreelancers: string;
  completedProjects: string;
  activeClients: string;
  techCategories: string;
  platformFeePercent: number;
  studioName?: string;
  studioTagline?: string;
  contactEmail?: string;
  contactPhone?: string;
}

export interface LiveUserSession {
  id: string;
  name: string;
  role: 'client' | 'freelancer' | 'admin' | 'visitor';
  location: string;
  ip: string;
  currentPage: string;
  device: string;
  connectedAt: string;
  status: 'active' | 'idle';
}

export interface AdminAccount {
  adminId: string;
  name: string;
  email: string;
  roleTitle: string;
  avatar: string;
  accessLevel: 'Super Admin' | 'Content Manager' | 'Escrow Auditor' | 'Security Officer';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  avatarScale?: number;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl?: string;
  skills: string[];
  bio?: string;
  email?: string;
  phone?: string;
  username?: string;
  password?: string;
  assignedProjectsCount?: number;
}

export interface PreviousProject {
  id: string;
  title: string;
  url: string;
  category: string;
  description?: string;
  customImage?: string;
  createdAt?: string;
}

export interface TeamTask {
  id: string;
  title: string;
  description: string;
  assignedToId: string;
  assignedToName: string;
  projectId?: string;
  projectTitle?: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Pending' | 'In Progress' | 'Under Review' | 'Completed';
  dueDate: string;
  assignedBy: string;
  createdAt: string;
  deliverableUrl?: string;
  memberNotes?: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  popular?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  projectCount: number;
  freelancerCount: number;
  avgHourlyRate: number;
  gradient: string;
}

export interface ProjectMilestone {
  id: string;
  title: string;
  description: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'in_progress' | 'submitted' | 'approved' | 'paid';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  requiredSkills: string[];
  budgetType: 'fixed' | 'hourly';
  minBudget: number;
  maxBudget: number;
  deadline: string;
  experienceLevel: 'Entry' | 'Intermediate' | 'Expert';
  clientId: string;
  clientName: string;
  clientAvatar: string;
  clientCompany?: string;
  clientRating: number;
  clientSpent: number;
  status: 'Pending' | 'In Progress' | 'Under Review' | 'Completed' | 'Cancelled';
  proposalsCount: number;
  createdAt: string;
  attachments?: string[];
  milestones?: ProjectMilestone[];
  selectedFreelancerId?: string;
  assignedTeamMemberId?: string;
  assignedTeamMemberName?: string;
  assignedTeamMemberAvatar?: string;
  progressPercent?: number;
}

export interface ProjectApplication {
  id: string;
  projectId: string;
  projectTitle: string;
  freelancerId: string;
  freelancerName: string;
  freelancerAvatar: string;
  freelancerTitle: string;
  freelancerRating: number;
  bidAmount: number;
  estimatedDays: number;
  coverLetter: string;
  submittedAt: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface Contract {
  id: string;
  projectId: string;
  projectTitle: string;
  clientId: string;
  clientName: string;
  freelancerId: string;
  freelancerName: string;
  freelancerAvatar: string;
  amount: number;
  startDate: string;
  dueDate: string;
  progressPercent: number;
  status: 'In Progress' | 'Under Review' | 'Completed' | 'Cancelled';
  milestones: ProjectMilestone[];
  submittedDeliverable?: string;
  submissionNotes?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  text: string;
  attachmentName?: string;
  attachmentSize?: string;
  timestamp: string;
  isRead: boolean;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  participantTitle: string;
  participantRole: UserRole;
  isOnline: boolean;
  lastMessage: string;
  lastMessageTimestamp: string;
  unreadCount: number;
}

export interface Review {
  id: string;
  projectId: string;
  projectTitle: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorRole: UserRole;
  targetId: string;
  targetName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface Transaction {
  id: string;
  invoiceNumber: string;
  date: string;
  amount: number;
  platformFee: number;
  netAmount: number;
  type: 'deposit' | 'payout' | 'milestone_release' | 'platform_fee';
  status: 'completed' | 'processing' | 'refunded';
  description: string;
  recipientOrPayer: string;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'application' | 'hire' | 'milestone' | 'message' | 'payment' | 'review';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface PortfolioItem {
  id: string;
  freelancerId: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  demoUrl?: string;
  githubUrl?: string;
}
