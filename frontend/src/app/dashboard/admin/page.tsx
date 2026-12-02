'use client';

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { TeamMember, ServiceCategory, TeamTask, Project, PreviousProject } from '@/types';
import PhotoCropModal from '@/components/common/PhotoCropModal';
import {
  ShieldCheck,
  Users,
  BarChart3,
  CheckCircle2,
  Edit3,
  Save,
  Activity,
  Globe,
  RefreshCw,
  Eye,
  Check,
  Clock,
  Briefcase,
  Plus,
  Trash2,
  Code2,
  Camera,
  UploadCloud,
  User,
  Layers,
  ClipboardList,
  Copy,
  KeyRound,
  LogOut,
  Lock,
  Sparkles,
  ExternalLink,
  Layout,
  Server,
  Smartphone,
  Video,
  Cpu,
  Film,
  EyeOff,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Crop,
  Menu,
  X
} from 'lucide-react';

const SERVICE_ICON_OPTIONS = [
  { name: 'Globe', label: 'Web / Globe', icon: Globe },
  { name: 'Layers', label: 'Full Stack / Layers', icon: Layers },
  { name: 'Layout', label: 'UI / Frontend', icon: Layout },
  { name: 'Server', label: 'Backend / Server', icon: Server },
  { name: 'Smartphone', label: 'Mobile App', icon: Smartphone },
  { name: 'ShieldCheck', label: 'Cybersecurity', icon: ShieldCheck },
  { name: 'Cpu', label: 'Hardware / IoT', icon: Cpu },
  { name: 'Video', label: 'Video Editing', icon: Video },
  { name: 'Film', label: 'Motion / Film', icon: Film },
  { name: 'Code2', label: 'Custom Code', icon: Code2 },
];

const GRADIENT_PRESETS = [
  { label: 'Studio Indigo', value: 'from-[#5665F5] to-[#7C66F5]' },
  { label: 'Royal Violet', value: 'from-purple-500 to-indigo-600' },
  { label: 'Ocean Blue', value: 'from-blue-500 to-indigo-600' },
  { label: 'Emerald Teal', value: 'from-emerald-500 to-teal-600' },
  { label: 'Hardware Amber', value: 'from-amber-500 to-orange-600' },
  { label: 'Rose Pink', value: 'from-pink-500 to-rose-600' },
  { label: 'Cyan Tech', value: 'from-cyan-500 to-blue-600' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const {
    currentUser,
    projects,
    updateProject,
    categories,
    addServiceCategory,
    updateServiceCategory,
    deleteServiceCategory,
    transactions,
    siteContent,
    updateSiteContent,
    liveUsers,
    refreshLiveUsers,
    adminAccounts,
    updateProjectStatus,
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
    logoutUser,
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    'orders' | 'tasks' | 'services' | 'team' | 'previous-projects' | 'cms' | 'live-users' | 'analytics'
  >('orders');
  const [isTabMenuOpen, setIsTabMenuOpen] = useState(false);
  const [actionNotice, setActionNotice] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [liveRoleFilter, setLiveRoleFilter] = useState<'all' | 'client' | 'admin' | 'visitor'>('all');
  const [revealedPasswords, setRevealedPasswords] = useState<Record<string, boolean>>({});

  // Team Member Modal State
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [cropModal, setCropModal] = useState<{
    isOpen: boolean;
    imageSrc: string;
    target: 'card' | 'form';
    memberId?: string;
    memberName?: string;
  }>({
    isOpen: false,
    imageSrc: '',
    target: 'card',
  });
  const [memberForm, setMemberForm] = useState({
    name: '',
    role: '',
    avatar: '',
    avatarScale: 1,
    githubUrl: 'https://github.com',
    linkedinUrl: 'https://linkedin.com',
    portfolioUrl: '',
    skills: 'Web Development, Full Stack, React',
    bio: 'Dedicated engineering specialist focused on clean architecture and high client satisfaction.',
    email: '',
    phone: '',
    username: '',
    password: '',
  });

  // Service Card Modal State
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({
    name: '',
    description: '',
    icon: 'Globe',
    gradient: 'from-[#5665F5] to-[#7C66F5]',
  });

  // Previous Done Projects Modal State
  const [isPrevProjModalOpen, setIsPrevProjModalOpen] = useState(false);
  const [editingPrevProjId, setEditingPrevProjId] = useState<string | null>(null);
  const [prevProjForm, setPrevProjForm] = useState({
    title: '',
    url: '',
    category: 'Business Website',
    description: '',
    customImage: '',
  });

  // New Task Form State
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    assignedToId: teamMembers[0]?.id || '',
    projectId: '',
    priority: 'High' as TeamTask['priority'],
    dueDate: '2026-12-15',
  });

  // CMS Form State
  const [cmsStudioName, setCmsStudioName] = useState(siteContent.studioName || 'DevSphere');
  const [cmsStudioTagline, setCmsStudioTagline] = useState(siteContent.studioTagline || 'Tech & Creative Studio');
  const [cmsHeadline, setCmsHeadline] = useState(siteContent.heroHeadline);
  const [cmsHighlight, setCmsHighlight] = useState(siteContent.heroHighlight);
  const [cmsSubtext, setCmsSubtext] = useState(siteContent.heroSubtext);
  const [cmsBanner, setCmsBanner] = useState(siteContent.bannerAnnouncement);
  const [cmsStat1, setCmsStat1] = useState(siteContent.totalFreelancers);
  const [cmsStat2, setCmsStat2] = useState(siteContent.completedProjects);
  const [cmsStat3, setCmsStat3] = useState(siteContent.activeClients);
  const [cmsStat4, setCmsStat4] = useState(siteContent.techCategories);
  const [cmsContactEmail, setCmsContactEmail] = useState(siteContent.contactEmail || 'zerowatts26@gmail.com');
  const [cmsContactPhone, setCmsContactPhone] = useState(siteContent.contactPhone || '+91 93614 19837');
  const [cmsSaved, setCmsSaved] = useState(false);

  const showNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(''), 3000);
  };

  // Single Super Admin Auth Gate
  if (!currentUser.isSuperAdmin) {
    return (
      <div className="min-h-screen bg-[#F6F5FF] py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#E9EAF2] shadow-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#F6F5FF] text-[#5665F5] flex items-center justify-center mx-auto border border-[#5665F5]/20">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#5665F5] bg-[#F6F5FF] px-3 py-1 rounded-full border border-[#5665F5]/20">
              Super Admin Portal Only
            </span>
            <h1 className="text-xl font-extrabold text-[#172033] mt-3">Master Super Admin Authentication Required</h1>
            <p className="text-xs text-[#737B91] mt-1.5 leading-relaxed">
              This command center is restricted to the single Master Super Admin account. Please sign in via the Unified Admin Portal.
            </p>
          </div>
          <div className="space-y-2.5">
            <Link
              to="/login"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#5665F5] to-[#7C66F5] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#5665F5]/25"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Sign In to Access Super Admin</span>
            </Link>
            {currentUser.teamMemberId && (
              <Link
                to="/dashboard/team"
                className="w-full py-2.5 rounded-2xl bg-[#F6F5FF] text-[#5665F5] border border-[#5665F5]/20 text-xs font-bold flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                <span>Go to My Team Admin Workspace</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Copy credential helper
  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  // Image Compression Helper
  const compressAndReadImage = (file: File, onDone: (dataUrl: string) => void) => {
    if (file.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB limit. Please choose a smaller photo.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          onDone(canvas.toDataURL('image/jpeg', 0.85));
        } else {
          onDone(ev.target?.result as string);
        }
      };
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  // Team Member CRUD Handlers
  const handleOpenAddMember = () => {
    setEditingMemberId(null);
    setMemberForm({
      name: '',
      role: 'Software Developer',
      avatar: '',
      avatarScale: 1,
      githubUrl: 'https://github.com',
      linkedinUrl: 'https://linkedin.com',
      portfolioUrl: '',
      skills: 'Full Stack, React, Node.js',
      bio: 'Core software developer delivering modern responsive web applications and reliable services.',
      email: '',
      phone: '',
      username: '',
      password: '',
    });
    setIsMemberModalOpen(true);
  };

  const handleOpenEditMember = (member: TeamMember) => {
    setEditingMemberId(member.id);
    setMemberForm({
      name: member.name,
      role: member.role,
      avatar: member.avatar || '',
      avatarScale: member.avatarScale ?? 1,
      githubUrl: member.githubUrl,
      linkedinUrl: member.linkedinUrl,
      portfolioUrl: member.portfolioUrl || '',
      skills: member.skills.join(', '),
      bio: member.bio || '',
      email: member.email || '',
      phone: member.phone || '',
      username: member.username || member.name.toLowerCase().replace(/[^a-z0-9]/g, ''),
      password: member.password || `${member.name.replace(/[^a-zA-Z0-9]/g, '')}@2026`,
    });
    setIsMemberModalOpen(true);
  };

  const handleAdjustAvatarScale = (member: TeamMember, delta: number) => {
    const current = member.avatarScale ?? 1;
    const next = Math.min(2.2, Math.max(0.6, Math.round((current + delta) * 100) / 100));
    updateTeamMember(member.id, { avatarScale: next });
  };

  const handleResetAvatarScale = (memberId: string) => {
    updateTeamMember(memberId, { avatarScale: 1 });
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressAndReadImage(file, (dataUrl) => {
        setCropModal({
          isOpen: true,
          imageSrc: dataUrl,
          target: 'form',
          memberName: memberForm.name || 'Member',
        });
      });
    }
    e.target.value = '';
  };

  const handleDirectMemberPhotoUpload = (
    memberId: string,
    memberName: string,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      compressAndReadImage(file, (dataUrl) => {
        setCropModal({
          isOpen: true,
          imageSrc: dataUrl,
          target: 'card',
          memberId,
          memberName,
        });
      });
    }
    e.target.value = '';
  };

  const handleApplyCrop = (croppedDataUrl: string) => {
    if (cropModal.target === 'card' && cropModal.memberId) {
      updateTeamMember(cropModal.memberId, { avatar: croppedDataUrl, avatarScale: 1 });
      showNotice(`Photo cropped & aligned for "${cropModal.memberName || 'Member'}"!`);
    } else if (cropModal.target === 'form') {
      setMemberForm((prev) => ({ ...prev, avatar: croppedDataUrl, avatarScale: 1 }));
    }
    setCropModal({ isOpen: false, imageSrc: '', target: 'card' });
  };

  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberForm.name.trim() || !memberForm.role.trim()) {
      alert('Please enter member name and role.');
      return;
    }

    const skillsArray = memberForm.skills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const defaultUsername = memberForm.name.toLowerCase().replace(/[^a-z0-9]/g, '') || `member${Date.now()}`;
    const defaultPassword = `${memberForm.name.replace(/[^a-zA-Z0-9]/g, '') || 'Team'}@2026`;

    if (editingMemberId) {
      updateTeamMember(editingMemberId, {
        name: memberForm.name,
        role: memberForm.role,
        avatar: memberForm.avatar,
        avatarScale: memberForm.avatarScale,
        githubUrl: memberForm.githubUrl,
        linkedinUrl: memberForm.linkedinUrl,
        portfolioUrl: memberForm.portfolioUrl,
        skills: skillsArray,
        bio: memberForm.bio,
        email: memberForm.email,
        phone: memberForm.phone,
        username: memberForm.username.trim() || defaultUsername,
        password: memberForm.password.trim() || defaultPassword,
      });
      showNotice(`Team member "${memberForm.name}" updated & synced across site!`);
    } else {
      addTeamMember({
        name: memberForm.name,
        role: memberForm.role,
        avatar: memberForm.avatar,
        avatarScale: memberForm.avatarScale,
        githubUrl: memberForm.githubUrl,
        linkedinUrl: memberForm.linkedinUrl,
        portfolioUrl: memberForm.portfolioUrl,
        skills: skillsArray,
        bio: memberForm.bio,
        email: memberForm.email,
        phone: memberForm.phone,
        username: memberForm.username.trim() || defaultUsername,
        password: memberForm.password.trim() || defaultPassword,
      });
      showNotice(`New team member "${memberForm.name}" added with admin credentials!`);
    }
    setIsMemberModalOpen(false);
  };

  const handleDeleteMember = (id: string, name: string) => {
    if (confirm(`Remove "${name}" from the core team?`)) {
      deleteTeamMember(id);
      showNotice(`Team member "${name}" removed.`);
    }
  };

  // Service Cards CRUD Handlers
  const handleOpenAddService = () => {
    setEditingServiceId(null);
    setServiceForm({
      name: '',
      description: '',
      icon: 'Globe',
      gradient: 'from-[#5665F5] to-[#7C66F5]',
    });
    setIsServiceModalOpen(true);
  };

  // Previous Done Projects CRUD Handlers
  const handleOpenAddPrevProj = () => {
    setEditingPrevProjId(null);
    setPrevProjForm({
      title: '',
      url: '',
      category: 'Business Website',
      description: '',
      customImage: '',
    });
    setIsPrevProjModalOpen(true);
  };

  const handleOpenEditPrevProj = (proj: PreviousProject) => {
    setEditingPrevProjId(proj.id);
    setPrevProjForm({
      title: proj.title,
      url: proj.url,
      category: proj.category || 'Business Website',
      description: proj.description || '',
      customImage: proj.customImage || '',
    });
    setIsPrevProjModalOpen(true);
  };

  const handlePrevProjImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      compressAndReadImage(file, (dataUrl) => {
        setPrevProjForm((prev) => ({ ...prev, customImage: dataUrl }));
      });
    }
    e.target.value = '';
  };

  const handleSavePrevProj = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prevProjForm.title.trim() || !prevProjForm.url.trim()) {
      alert('Please enter both Project Name and Website URL.');
      return;
    }
    if (editingPrevProjId) {
      updatePreviousProject(editingPrevProjId, {
        title: prevProjForm.title.trim(),
        url: prevProjForm.url.trim(),
        category: prevProjForm.category.trim() || 'Business Website',
        description: prevProjForm.description.trim(),
        customImage: prevProjForm.customImage,
      });
      showNotice(`Previous project "${prevProjForm.title}" updated & live on main page!`);
    } else {
      addPreviousProject({
        title: prevProjForm.title.trim(),
        url: prevProjForm.url.trim(),
        category: prevProjForm.category.trim() || 'Business Website',
        description: prevProjForm.description.trim(),
        customImage: prevProjForm.customImage,
      });
      showNotice(`Website "${prevProjForm.title}" added to Previous Done Projects on main page!`);
    }
    setIsPrevProjModalOpen(false);
  };

  const handleDeletePrevProj = (id: string, title: string) => {
    if (confirm(`Remove "${title}" from Previous Done Projects?`)) {
      deletePreviousProject(id);
      showNotice(`Removed "${title}" from Previous Done Projects.`);
    }
  };

  const handleOpenEditService = (cat: ServiceCategory) => {
    setEditingServiceId(cat.id);
    setServiceForm({
      name: cat.name,
      description: cat.description,
      icon: cat.icon || 'Globe',
      gradient: cat.gradient || 'from-[#5665F5] to-[#7C66F5]',
    });
    setIsServiceModalOpen(true);
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.name.trim() || !serviceForm.description.trim()) {
      alert('Please fill in the Service Card Title and Description.');
      return;
    }

    if (editingServiceId) {
      updateServiceCategory(editingServiceId, {
        name: serviceForm.name.trim(),
        description: serviceForm.description.trim(),
        icon: serviceForm.icon,
        gradient: serviceForm.gradient,
      });
      showNotice(`Service card "${serviceForm.name}" updated live!`);
    } else {
      addServiceCategory({
        name: serviceForm.name.trim(),
        description: serviceForm.description.trim(),
        icon: serviceForm.icon,
        gradient: serviceForm.gradient,
      });
      showNotice(`New Service Card "${serviceForm.name}" added live to website!`);
    }
    setIsServiceModalOpen(false);
  };

  const handleDeleteService = (id: string, name: string) => {
    if (confirm(`Delete service card "${name}" from the website?`)) {
      deleteServiceCategory(id);
      showNotice(`Service card "${name}" removed.`);
    }
  };

  // Assign Task Handler
  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    const assignee = teamMembers.find((m) => m.id === taskForm.assignedToId);
    if (!assignee || !taskForm.title.trim()) {
      alert('Please choose a Team Member and enter a Task Title.');
      return;
    }
    const relatedProject = projects.find((p) => p.id === taskForm.projectId);
    createTeamTask({
      title: taskForm.title.trim(),
      description: taskForm.description.trim() || 'Assigned sprint deliverable from Super Admin.',
      assignedToId: assignee.id,
      assignedToName: assignee.name,
      projectId: relatedProject?.id,
      projectTitle: relatedProject?.title,
      priority: taskForm.priority,
      dueDate: taskForm.dueDate,
    });
    setTaskForm({
      title: '',
      description: '',
      assignedToId: assignee.id,
      projectId: '',
      priority: 'High',
      dueDate: '2026-12-15',
    });
    showNotice(`Task assigned to ${assignee.name} (${assignee.username})!`);
  };

  // CMS Save Handler
  const handleSaveCMS = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteContent({
      studioName: cmsStudioName,
      studioTagline: cmsStudioTagline,
      heroHeadline: cmsHeadline,
      heroHighlight: cmsHighlight,
      heroSubtext: cmsSubtext,
      bannerAnnouncement: cmsBanner,
      totalFreelancers: cmsStat1,
      completedProjects: cmsStat2,
      activeClients: cmsStat3,
      techCategories: cmsStat4,
      contactEmail: cmsContactEmail,
      contactPhone: cmsContactPhone,
    });
    setCmsSaved(true);
    showNotice('Website customization saved & live across the platform!');
    setTimeout(() => setCmsSaved(false), 2500);
  };

  const totalVolume = transactions.reduce((acc, tx) => acc + tx.amount, 0);
  const filteredLiveUsers = liveUsers.filter((u) =>
    liveRoleFilter === 'all' ? true : u.role === liveRoleFilter
  );

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Master Super Admin Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Single Portal • Master Super Admin Command Center</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033]">
              Super Admin Control Panel
            </h1>
            <p className="text-xs sm:text-sm text-[#737B91] mt-1">
              Manage service cards, core team members &amp; GitHub/photo profiles, assign tasks to team admins, customize website content, and monitor live users.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3.5 py-2 rounded-xl border border-emerald-200 text-xs font-bold">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>{liveUsers.length} Live Users</span>
            </div>
            <Link
              to="/"
              className="px-4 py-2 bg-white hover:bg-[#F6F5FF] text-[#172033] text-xs font-bold rounded-xl border border-[#E9EAF2] flex items-center gap-1.5 transition-all shadow-xs"
            >
              <Eye className="w-3.5 h-3.5 text-[#5665F5]" />
              <span>Live Website</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                logoutUser();
                navigate('/login');
              }}
              className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold rounded-xl border border-rose-200 flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {actionNotice && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-semibold flex items-center gap-2 shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionNotice}</span>
          </div>
        )}

        {/* Sandwich Menu Navigation */}
        {(() => {
          const adminTabs = [
            { id: 'orders', label: 'Client Orders', icon: Briefcase, count: projects.length },
            { id: 'tasks', label: 'Assign Team Tasks', icon: ClipboardList, count: teamTasks.length },
            { id: 'services', label: 'Service Cards', icon: Layers, count: categories.length },
            { id: 'team', label: 'Team Members & Logins', icon: Users, count: teamMembers.length },
            { id: 'previous-projects', label: 'Previous Done Projects', icon: Globe, count: previousProjects.length },
            { id: 'cms', label: 'Website Customization', icon: Edit3 },
            { id: 'live-users', label: 'Live Users', icon: Activity, count: liveUsers.length },
            { id: 'analytics', label: 'Super Admin & Analytics', icon: BarChart3 },
          ] as const;

          const currentTab = adminTabs.find((t) => t.id === activeTab) || adminTabs[0];
          const CurrentIcon = currentTab.icon;

          return (
            <div className="relative">
              <div className="flex items-center justify-between gap-3 p-2.5 bg-white rounded-2xl border border-[#E9EAF2] shadow-xs">
                <div className="flex items-center gap-2.5 px-2">
                  <div className="w-8 h-8 rounded-xl bg-[#5665F5] text-white flex items-center justify-center shadow-sm shadow-[#5665F5]/25">
                    <CurrentIcon className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs sm:text-sm font-extrabold text-[#172033]">
                      {currentTab.label}
                    </span>
                    {'count' in currentTab && currentTab.count !== undefined && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F6F5FF] text-[#5665F5] border border-[#5665F5]/20">
                        {currentTab.count}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsTabMenuOpen((prev) => !prev)}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F6F5FF] hover:bg-[#5665F5] text-[#5665F5] hover:text-white text-xs font-bold border border-[#5665F5]/20 transition-all cursor-pointer"
                  aria-label="Toggle Admin Sections Menu"
                >
                  {isTabMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                  <span>Menu</span>
                </button>
              </div>

              {isTabMenuOpen && (
                <div className="mt-2 p-2.5 bg-white rounded-2xl border border-[#E9EAF2] shadow-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 animate-fade-in">
                  {adminTabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(tab.id);
                          setIsTabMenuOpen(false);
                        }}
                        className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#5665F5] text-white shadow-md shadow-[#5665F5]/25'
                            : 'text-[#172033] hover:text-[#5665F5] hover:bg-[#F6F5FF]'
                        }`}
                      >
                        <span className="flex items-center gap-2 truncate">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="truncate">{tab.label}</span>
                        </span>
                        {'count' in tab && tab.count !== undefined && (
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ${
                              isActive ? 'bg-white/20 text-white' : 'bg-[#F6F5FF] text-[#5665F5]'
                            }`}
                          >
                            {tab.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}

        {/* 1. CLIENT ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                  <span>Client Project Orders &amp; Team Assignment</span>
                  <span className="text-xs bg-[#5665F5] text-white font-bold px-2.5 py-0.5 rounded-full">
                    {projects.length} Orders
                  </span>
                </h2>
                <p className="text-xs text-[#737B91] mt-0.5">
                  Review all submitted client project ideas in ₹ INR, update status, and assign orders directly to Core Team Members.
                </p>
              </div>
              <Link
                to="/projects/new"
                className="px-4 py-2 bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-1.5 self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Create Client Order</span>
              </Link>
            </div>

            <div className="space-y-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="p-5 rounded-2xl bg-[#F6F5FF]/40 border border-[#E9EAF2] hover:border-[#5665F5]/40 transition-all space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#5665F5] bg-white px-2 py-0.5 rounded-md border border-[#5665F5]/20">
                          ORDER #{project.id.toUpperCase()}
                        </span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {project.category}
                        </span>
                        <span className="text-[11px] text-[#737B91] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#5665F5]" />
                          {project.createdAt}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#172033] pt-1">{project.title}</h3>
                      <p className="text-xs text-[#737B91] line-clamp-2">{project.description}</p>

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                        <span className="text-[#172033] font-semibold">
                          Client: <strong>{project.clientName}</strong> ({project.clientCompany || 'Client'})
                        </span>
                        <span className="text-[#737B91]">• Deadline: {project.deadline}</span>
                      </div>
                    </div>

                    <div className="flex flex-col lg:items-end justify-between gap-3 border-t lg:border-t-0 pt-3 lg:pt-0 shrink-0">
                      <div>
                        <span className="text-[10px] text-[#737B91] block uppercase tracking-wider lg:text-right font-semibold">
                          Scope Quote (₹ INR)
                        </span>
                        <span className="text-lg font-black text-emerald-700 lg:text-right block">
                          ₹{project.minBudget.toLocaleString('en-IN')} – ₹{project.maxBudget.toLocaleString('en-IN')}
                        </span>
                        <div className="flex items-center lg:justify-end gap-2 mt-1">
                          <select
                            value={project.status}
                            onChange={(e) => {
                              updateProjectStatus(project.id, e.target.value as Project['status']);
                              showNotice(`Order #${project.id} status updated to "${e.target.value}"`);
                            }}
                            className="px-2.5 py-1 rounded-lg border border-[#E9EAF2] bg-white text-[11px] font-bold text-[#172033] cursor-pointer"
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          to={`/projects/${project.id}`}
                          className="px-3 py-1.5 rounded-xl bg-white border border-[#E9EAF2] hover:bg-[#F6F5FF] text-xs font-semibold text-[#172033]"
                        >
                          View Details
                        </Link>
                        {project.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => {
                              updateProjectStatus(project.id, 'In Progress');
                              showNotice(`Order #${project.id} approved and moved to In Progress!`);
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Assign Work Row */}
                  <div className="pt-3 border-t border-[#E9EAF2] flex flex-wrap items-center justify-between gap-3 bg-white p-3.5 rounded-xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-xs font-bold text-[#172033] flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-[#5665F5]" />
                        <span>Assign to Team Admin:</span>
                      </span>
                      <select
                        value={project.assignedTeamMemberId || ''}
                        onChange={(e) => {
                          if (e.target.value) {
                            assignProjectToTeamMember(project.id, e.target.value);
                            showNotice(`Order #${project.id} assigned to team member!`);
                          }
                        }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-[#E9EAF2] bg-[#F6F5FF] font-semibold text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5] cursor-pointer"
                      >
                        <option value="">-- Select Team Specialist --</option>
                        {teamMembers.map((member) => (
                          <option key={member.id} value={member.id}>
                            {member.name} ({member.role})
                          </option>
                        ))}
                      </select>
                    </div>

                    {project.assignedTeamMemberName ? (
                      <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-purple-50 border border-purple-200 text-purple-800 text-xs font-bold">
                        <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse" />
                        <span>Assigned to: {project.assignedTeamMemberName} ({project.progressPercent || 0}%)</span>
                      </div>
                    ) : (
                      <span className="text-[11px] text-amber-600 font-semibold bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                        Unassigned • Select a Team Admin above
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 2. ASSIGN TASKS TO TEAM ADMINS TAB */}
        {activeTab === 'tasks' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Create & Assign Task Form */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-[#E9EAF2] shadow-sm h-fit space-y-5">
              <div>
                <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-[#5665F5]" />
                  <span>Assign New Task to Admin</span>
                </h2>
                <p className="text-xs text-[#737B91] mt-0.5">
                  Assigned tasks immediately appear inside that Team Member&apos;s Admin Dashboard (`/dashboard/team`).
                </p>
              </div>

              <form onSubmit={handleCreateTask} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Task Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Deploy Hardware Telemetry API"
                    value={taskForm.title}
                    onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Assign To Team Admin *</label>
                  <select
                    value={taskForm.assignedToId}
                    onChange={(e) => setTaskForm({ ...taskForm, assignedToId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] bg-[#F6F5FF]/60 text-xs font-semibold text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none cursor-pointer"
                  >
                    {teamMembers.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} — {m.role} (@{m.username})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Related Client Order (Optional)</label>
                  <select
                    value={taskForm.projectId}
                    onChange={(e) => setTaskForm({ ...taskForm, projectId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none cursor-pointer"
                  >
                    <option value="">-- General Studio Task --</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        #{p.id} — {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">Priority</label>
                    <select
                      value={taskForm.priority}
                      onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value as TeamTask['priority'] })}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Urgent">Urgent</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">Due Date</label>
                    <input
                      type="date"
                      value={taskForm.dueDate}
                      onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Task Instructions &amp; Scope</label>
                  <textarea
                    rows={3}
                    placeholder="Detailed deliverables, deadline expectations, and links..."
                    value={taskForm.description}
                    onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold shadow-md shadow-[#5665F5]/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Assign Task to Team Admin</span>
                </button>
              </form>
            </div>

            {/* Active Assigned Tasks List */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-[#E9EAF2] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-[#172033]">
                  Live Team Task Tracker ({teamTasks.length})
                </h2>
                <Link
                  to="/dashboard/team"
                  className="text-xs font-bold text-[#5665F5] hover:underline flex items-center gap-1"
                >
                  <span>Preview Team Workspace</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-3">
                {teamTasks.map((task) => (
                  <div
                    key={task.id}
                    className="p-4 rounded-2xl bg-[#F6F5FF]/50 border border-[#E9EAF2] space-y-2.5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#5665F5] text-white text-[10px] font-bold">
                            Assigned: {task.assignedToName}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                              task.priority === 'Urgent'
                                ? 'bg-rose-50 text-rose-700 border-rose-200'
                                : task.priority === 'High'
                                ? 'bg-amber-50 text-amber-700 border-amber-200'
                                : 'bg-blue-50 text-blue-700 border-blue-200'
                            }`}
                          >
                            {task.priority}
                          </span>
                          <span className="text-[11px] text-[#737B91]">Due: {task.dueDate}</span>
                        </div>
                        <h3 className="font-bold text-sm text-[#172033]">{task.title}</h3>
                        <p className="text-xs text-[#737B91] mt-0.5">{task.description}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          value={task.status}
                          onChange={(e) => {
                            updateTeamTask(task.id, { status: e.target.value as TeamTask['status'] });
                            showNotice(`Task "${task.title}" marked ${e.target.value}`);
                          }}
                          className="px-2.5 py-1.5 rounded-xl border border-[#E9EAF2] bg-white text-[11px] font-bold text-[#172033] cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Completed">Completed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => {
                            deleteTeamTask(task.id);
                            showNotice('Task deleted.');
                          }}
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 border border-rose-200 cursor-pointer"
                          title="Delete task"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {(task.deliverableUrl || task.memberNotes) && (
                      <div className="p-3 rounded-xl bg-white border border-[#E9EAF2] text-xs space-y-1">
                        {task.memberNotes && (
                          <p className="text-[#172033]">
                            <strong className="text-[#5665F5]">Member Note:</strong> {task.memberNotes}
                          </p>
                        )}
                        {task.deliverableUrl && (
                          <a
                            href={task.deliverableUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[#5665F5] font-semibold hover:underline"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>{task.deliverableUrl}</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 3. SERVICE CARDS MANAGER TAB */}
        {activeTab === 'services' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9EAF2]">
              <div>
                <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                  <Layers className="w-5 h-5 text-[#5665F5]" />
                  <span>Website Service Cards Manager</span>
                  <span className="text-xs bg-[#5665F5] text-white font-bold px-2.5 py-0.5 rounded-full">
                    {categories.length} Active Cards
                  </span>
                </h2>
                <p className="text-xs text-[#737B91] mt-0.5">
                  Add, edit, or delete service cards (Web Development, Hardware Solutions, Video Editing, AI Agents, etc.). Updates appear live on Homepage Slide 2 &amp; `/categories`.
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenAddService}
                className="px-4 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-[#5665F5]/25 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Service Card</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {categories.map((cat) => {
                const iconEntry = SERVICE_ICON_OPTIONS.find((i) => i.name === cat.icon) || SERVICE_ICON_OPTIONS[0];
                const IconComp = iconEntry.icon;

                return (
                  <div
                    key={cat.id}
                    className="p-5 rounded-3xl bg-[#F6F5FF]/40 border border-[#E9EAF2] hover:border-[#5665F5]/40 flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${cat.gradient || 'from-[#5665F5] to-[#7C66F5]'} text-white flex items-center justify-center shadow-sm`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                          Based on Scope (₹ INR)
                        </span>
                      </div>
                      <h3 className="font-bold text-base text-[#172033]">{cat.name}</h3>
                      <p className="text-xs text-[#737B91] mt-1.5 leading-relaxed line-clamp-3">
                        {cat.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E9EAF2] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenEditService(cat)}
                        className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#5665F5] text-[#5665F5] hover:text-white border border-[#E9EAF2] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Card</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteService(cat.id, cat.name)}
                        className="p-1.5 rounded-xl text-rose-500 hover:bg-rose-50 border border-rose-200 cursor-pointer"
                        title="Delete Service Card"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4. TEAM MEMBERS, PHOTOS, GITHUB & ADMIN LOGINS TAB */}
        {activeTab === 'team' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9EAF2]">
              <div>
                <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#5665F5]" />
                  <span>Team Members, Photos, GitHub &amp; Admin Logins</span>
                  <span className="text-xs bg-[#5665F5] text-white font-bold px-2 py-0.5 rounded-full">
                    {teamMembers.length} Members
                  </span>
                </h2>
                <p className="text-xs text-[#737B91] mt-0.5">
                  Edit member names, upload photos, update GitHub/LinkedIn links, and copy/reset each member&apos;s Admin Portal Login ID &amp; Password.
                </p>
              </div>

              <button
                type="button"
                onClick={handleOpenAddMember}
                className="px-4 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-[#5665F5]/25 cursor-pointer self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add Team Member</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {teamMembers.map((member) => {
                const isRevealed = !!revealedPasswords[member.id];
                const credText = `Name: ${member.name}\nUsername: ${member.username}\nPassword: ${member.password}\nPortal: /login`;

                return (
                  <div
                    key={member.id}
                    className="bg-white rounded-3xl border border-[#E9EAF2] p-5 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-3.5">
                      {/* Large Photo Upload */}
                      <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F6F5FF] via-slate-50 to-[#E9EAF2] border border-[#E9EAF2] flex items-center justify-center shadow-inner">
                        {member.avatar ? (
                          <img
                            src={member.avatar}
                            alt={member.name}
                            style={{
                              transform: `scale(${member.avatarScale ?? 1})`,
                              transformOrigin: 'center center',
                            }}
                            className="w-full h-full object-cover object-center transition-transform duration-200"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center space-y-2">
                            <div className="w-16 h-16 rounded-2xl bg-white border border-[#E9EAF2] shadow-xs flex items-center justify-center text-[#5665F5]">
                              <User className="w-8 h-8 text-[#5665F5]/70" />
                            </div>
                            <span className="text-sm font-bold text-[#172033]">{member.name}</span>
                            <span className="text-[11px] text-[#737B91]">No photo uploaded yet</span>
                          </div>
                        )}

                        {member.avatar && (
                          <div className="absolute bottom-3 left-3 z-20 flex items-center gap-0.5 bg-white/95 backdrop-blur-xs rounded-xl shadow-md border border-[#E9EAF2] p-1">
                            <button
                              type="button"
                              onClick={() => handleAdjustAvatarScale(member, -0.1)}
                              title="Minimize photo size"
                              className="w-6 h-7 rounded-lg hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <ZoomOut className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResetAvatarScale(member.id)}
                              title="Reset photo size to 100%"
                              className="px-1 h-7 rounded-lg hover:bg-[#F6F5FF] text-[10px] font-bold text-[#172033] tabular-nums cursor-pointer"
                            >
                              {Math.round((member.avatarScale ?? 1) * 100)}%
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAdjustAvatarScale(member, 0.1)}
                              title="Maximize photo size"
                              className="w-6 h-7 rounded-lg hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <ZoomIn className="w-3.5 h-3.5" />
                            </button>
                            <div className="w-px h-4 bg-[#E9EAF2] mx-0.5" />
                            <button
                              type="button"
                              onClick={() =>
                                setCropModal({
                                  isOpen: true,
                                  imageSrc: member.avatar,
                                  target: 'card',
                                  memberId: member.id,
                                  memberName: member.name,
                                })
                              }
                              title="Crop & Align Photo"
                              className="px-2 h-7 rounded-lg bg-[#F6F5FF] hover:bg-[#5665F5] text-[#5665F5] hover:text-white text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                            >
                              <Crop className="w-3 h-3" />
                              <span>Crop</span>
                            </button>
                          </div>
                        )}

                        <label className="absolute bottom-3 right-3 z-20 px-2.5 py-1.5 sm:px-3.5 sm:py-2 bg-white/95 hover:bg-white text-[#172033] text-[11px] sm:text-xs font-bold rounded-xl shadow-md border border-[#E9EAF2] flex items-center gap-1.5 transition-all cursor-pointer">
                          <Camera className="w-4 h-4 text-[#5665F5]" />
                          <span>{member.avatar ? 'Change Photo' : 'Upload Photo'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleDirectMemberPhotoUpload(member.id, member.name, e)}
                          />
                        </label>
                      </div>

                      <div>
                        <h3 className="font-bold text-base text-[#172033]">{member.name}</h3>
                        <p className="text-xs font-bold text-[#5665F5] mt-0.5">{member.role}</p>
                        <p className="text-xs text-[#737B91] line-clamp-2 mt-1.5 leading-relaxed">
                          {member.bio}
                        </p>
                      </div>

                      {/* Admin Login Credentials Box */}
                      <div className="p-3 rounded-2xl bg-[#F6F5FF] border border-[#5665F5]/20 space-y-1.5 text-[11px]">
                        <div className="flex items-center justify-between font-bold text-[#172033]">
                          <span className="flex items-center gap-1 text-[#5665F5]">
                            <KeyRound className="w-3.5 h-3.5" />
                            Admin Portal Login
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyText(member.id, credText)}
                            className="px-2 py-0.5 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[10px] font-bold text-[#5665F5] flex items-center gap-1 cursor-pointer"
                          >
                            {copiedId === member.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-600" />
                                <span className="text-emerald-600">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[#737B91]">Username:</span>
                          <span className="font-mono font-bold text-[#172033]">{member.username}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-[#737B91]">Password:</span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono font-bold text-[#172033]">
                              {isRevealed ? member.password : '••••••••••••'}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setRevealedPasswords((prev) => ({
                                  ...prev,
                                  [member.id]: !isRevealed,
                                }))
                              }
                              className="text-[#737B91] hover:text-[#5665F5] cursor-pointer"
                            >
                              {isRevealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* GitHub & LinkedIn */}
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold truncate">
                          <Code2 className="w-3.5 h-3.5 text-[#5665F5] shrink-0" />
                          <a href={member.githubUrl} target="_blank" rel="noreferrer" className="text-[#5665F5] hover:underline truncate">
                            {member.githubUrl}
                          </a>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold truncate">
                          <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <a href={member.linkedinUrl} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline truncate">
                            {member.linkedinUrl}
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E9EAF2] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenEditMember(member)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#F6F5FF] hover:bg-[#5665F5] text-[#5665F5] hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Name, Links &amp; Login</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMember(member.id, member.name)}
                        className="p-1.5 rounded-xl text-rose-500 hover:bg-rose-50 border border-rose-200 cursor-pointer"
                        title="Delete member"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 4B. PREVIOUS DONE PROJECTS TAB (Live Website Front-Page Showcase) */}
        {activeTab === 'previous-projects' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9EAF2]">
              <div>
                <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                  <Globe className="w-5 h-5 text-[#5665F5]" />
                  <span>Previous Done Projects (Website Showcase)</span>
                  <span className="text-xs bg-[#5665F5] text-white font-bold px-2.5 py-0.5 rounded-full">
                    {previousProjects.length} Live
                  </span>
                </h2>
                <p className="text-xs text-[#737B91] mt-0.5">
                  Paste any delivered website link here — its front page preview automatically appears in the &ldquo;Previous Done Projects&rdquo; section on the main website.
                </p>
              </div>
              <button
                type="button"
                onClick={handleOpenAddPrevProj}
                className="px-4 py-2.5 bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold rounded-xl shadow-md shadow-[#5665F5]/25 flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Website Link</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {previousProjects.map((proj) => {
                const normalizedUrl = /^https?:\/\//i.test(proj.url) ? proj.url : `https://${proj.url}`;
                const previewImg =
                  proj.customImage ||
                  `https://s0.wp.com/mshots/v1/${encodeURIComponent(normalizedUrl)}?w=1000`;

                return (
                  <div
                    key={proj.id}
                    className="bg-white rounded-3xl border border-[#E9EAF2] p-4 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-3">
                      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#F6F5FF] border border-[#E9EAF2]">
                        <img
                          src={previewImg}
                          alt={proj.title}
                          className="w-full h-full object-cover object-top"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 border border-[#E9EAF2] text-[10px] font-bold text-[#5665F5] shadow-xs">
                          {proj.category}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-bold text-base text-[#172033]">{proj.title}</h3>
                        <a
                          href={normalizedUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-mono text-[#5665F5] hover:underline flex items-center gap-1 mt-0.5 truncate"
                        >
                          <ExternalLink className="w-3 h-3 shrink-0" />
                          <span className="truncate">{normalizedUrl}</span>
                        </a>
                        {proj.description && (
                          <p className="text-xs text-[#737B91] line-clamp-2 mt-1.5 leading-relaxed">
                            {proj.description}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E9EAF2] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenEditPrevProj(proj)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#F6F5FF] hover:bg-[#5665F5] text-[#5665F5] hover:text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit Link &amp; Info</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePrevProj(proj.id, proj.title)}
                        className="p-1.5 rounded-xl text-rose-500 hover:bg-rose-50 border border-rose-200 cursor-pointer"
                        title="Delete project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 5. WEBSITE CUSTOMIZATION CMS TAB */}
        {activeTab === 'cms' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E9EAF2]">
              <div>
                <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-[#5665F5]" />
                  <span>Full Website Customization (Live CMS)</span>
                </h2>
                <p className="text-xs text-[#737B91] mt-0.5">
                  Customize studio branding, hero text, homepage stats, and contact info directly from Super Admin. Saved persistently and shown live.
                </p>
              </div>
              {cmsSaved && (
                <span className="px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Saved &amp; Live!</span>
                </span>
              )}
            </div>

            <form onSubmit={handleSaveCMS} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Studio Brand Name (Navbar &amp; Footer)</label>
                  <input
                    type="text"
                    value={cmsStudioName}
                    onChange={(e) => setCmsStudioName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Studio Tagline</label>
                  <input
                    type="text"
                    value={cmsStudioTagline}
                    onChange={(e) => setCmsStudioTagline(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Hero Main Headline (Prefix)</label>
                  <input
                    type="text"
                    value={cmsHeadline}
                    onChange={(e) => setCmsHeadline(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Hero Highlight Phrase (Gradient Text)</label>
                  <input
                    type="text"
                    value={cmsHighlight}
                    onChange={(e) => setCmsHighlight(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">Hero Supporting Subtitle</label>
                <textarea
                  rows={3}
                  value={cmsSubtext}
                  onChange={(e) => setCmsSubtext(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">Top Pill Announcement</label>
                <input
                  type="text"
                  value={cmsBanner}
                  onChange={(e) => setCmsBanner(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Stat Card #1 Value</label>
                  <input
                    type="text"
                    value={cmsStat1}
                    onChange={(e) => setCmsStat1(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Stat Card #2 Value</label>
                  <input
                    type="text"
                    value={cmsStat2}
                    onChange={(e) => setCmsStat2(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Stat Card #3 Value</label>
                  <input
                    type="text"
                    value={cmsStat3}
                    onChange={(e) => setCmsStat3(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Stat Card #4 Value</label>
                  <input
                    type="text"
                    value={cmsStat4}
                    onChange={(e) => setCmsStat4(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Contact Email</label>
                  <input
                    type="email"
                    value={cmsContactEmail}
                    onChange={(e) => setCmsContactEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Contact Phone / WhatsApp</label>
                  <input
                    type="text"
                    value={cmsContactPhone}
                    onChange={(e) => setCmsContactPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white font-bold text-xs shadow-md shadow-[#5665F5]/25 flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save &amp; Publish Website Customization</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* 6. LIVE ACTIVE USERS MONITOR TAB */}
        {activeTab === 'live-users' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E9EAF2]">
              <div>
                <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                  <Activity className="w-5 h-5 text-emerald-500" />
                  <span>Live Active Users Monitor</span>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                    {liveUsers.length} Connected
                  </span>
                </h2>
                <p className="text-xs text-[#737B91] mt-0.5">
                  Real-time sessions of active Clients, Team Admins, and Website Visitors browsing right now.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(['all', 'client', 'admin', 'visitor'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setLiveRoleFilter(r)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize cursor-pointer border ${
                      liveRoleFilter === r
                        ? 'bg-[#5665F5] text-white border-[#5665F5]'
                        : 'bg-[#F6F5FF] text-[#172033] border-[#E9EAF2]'
                    }`}
                  >
                    {r}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={refreshLiveUsers}
                  className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#5665F5] text-[#5665F5] hover:text-white text-xs font-bold border border-[#5665F5]/20 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh Live Feed</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F6F5FF] text-[#172033] font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="py-3 px-4 rounded-l-xl">User / Session</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Location &amp; IP</th>
                    <th className="py-3 px-4">Active Route</th>
                    <th className="py-3 px-4">Device</th>
                    <th className="py-3 px-4 rounded-r-xl">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EAF2]">
                  {filteredLiveUsers.map((session) => (
                    <tr key={session.id} className="hover:bg-[#F6F5FF]/50 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-[#172033] flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            session.status === 'active' ? 'bg-emerald-500 animate-pulse' : 'bg-gray-400'
                          }`}
                        />
                        <span>{session.name}</span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            session.role === 'admin'
                              ? 'bg-purple-100 text-purple-800'
                              : session.role === 'client'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          {session.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-[#737B91]">
                        <span className="font-semibold text-[#172033] block">{session.location}</span>
                        <span className="font-mono text-[10px]">{session.ip}</span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-[11px] text-[#5665F5]">{session.currentPage}</td>
                      <td className="py-3.5 px-4 text-[#737B91]">{session.device}</td>
                      <td className="py-3.5 px-4 text-[#737B91]">{session.connectedAt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 7. SINGLE SUPER ADMIN ACCOUNT, TEAM CREDENTIALS & STUDIO ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-[#5665F5]" />
                    <span>Single Super Admin Account &amp; Team Admin Directory</span>
                  </h2>
                  <p className="text-xs text-[#737B91] mt-0.5">
                    One dedicated Super Admin portal (`/admin/login`) with individual Team Member Admin accounts.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const allCreds = [
                      `=== SUPER ADMIN (SINGLE MASTER ACCOUNT) ===\nPortal URL: /admin/login\nUsername / ID: superadmin\nEmail: superadmin@devsphere.studio\nPassword: SuperAdmin@2026`,
                      `=== TEAM MEMBER ADMINS ===\n` +
                        teamMembers
                          .map((m) => `• ${m.name} (${m.role})\n  Username: ${m.username}\n  Password: ${m.password}`)
                          .join('\n\n'),
                    ].join('\n\n');
                    handleCopyText('all-creds', allCreds);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  {copiedId === 'all-creds' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'all-creds' ? 'Copied All Logins!' : 'Copy All Credentials'}</span>
                </button>
              </div>

              {/* Single Master Super Admin Card */}
              {adminAccounts.map((acc) => (
                <div
                  key={acc.adminId}
                  className="p-5 rounded-2xl bg-gradient-to-r from-[#172033] to-[#312E81] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={acc.avatar}
                      alt={acc.name}
                      className="w-12 h-12 rounded-xl object-cover ring-2 ring-[#5665F5]"
                    />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                        Single Master Account
                      </span>
                      <h3 className="font-bold text-base">{acc.name}</h3>
                      <p className="text-xs text-slate-300">{acc.roleTitle}</p>
                    </div>
                  </div>
                  <div className="text-xs space-y-1 bg-white/10 px-4 py-2.5 rounded-xl border border-white/15">
                    <div>
                      Username: <strong className="font-mono text-indigo-200">superadmin</strong>
                    </div>
                    <div>
                      Email: <strong className="font-mono text-indigo-200">{acc.email}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Studio INR Metrics */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-5">
              <h2 className="font-bold text-base text-[#172033]">Studio Financials &amp; Volume (₹ INR)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="p-5 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                  <span className="text-xs font-semibold text-[#737B91]">Total Studio Order Value</span>
                  <div className="text-2xl font-black text-[#172033] mt-1">
                    ₹{(totalVolume + projects.reduce((s, p) => s + p.minBudget, 0)).toLocaleString('en-IN')}.00
                  </div>
                </div>
                <div className="p-5 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                  <span className="text-xs font-semibold text-[#737B91]">Active Service Pillars</span>
                  <div className="text-2xl font-black text-[#5665F5] mt-1">{categories.length} Services</div>
                </div>
                <div className="p-5 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                  <span className="text-xs font-semibold text-[#737B91]">Core Team &amp; Tasks</span>
                  <div className="text-2xl font-black text-emerald-600 mt-1">
                    {teamMembers.length} Members / {teamTasks.length} Tasks
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Team Member Add / Edit Modal */}
      {isMemberModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E9EAF2] space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9EAF2]">
              <h3 className="text-lg font-bold text-[#172033]">
                {editingMemberId ? 'Edit Team Member, Links & Login' : 'Add New Core Team Member'}
              </h3>
              <button
                type="button"
                onClick={() => setIsMemberModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F6F5FF] hover:bg-gray-200 flex items-center justify-center text-[#737B91] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveMember} className="space-y-4">
              {/* Photo Upload */}
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5">Member Photo</label>
                {memberForm.avatar ? (
                  <div className="space-y-2.5">
                    <div className="relative w-full h-56 rounded-2xl overflow-hidden border-2 border-[#5665F5] group bg-gradient-to-br from-[#F6F5FF] to-[#E9EAF2]">
                      <img
                        src={memberForm.avatar}
                        alt="Preview"
                        style={{
                          transform: `scale(${memberForm.avatarScale})`,
                          transformOrigin: 'center top',
                        }}
                        className="w-full h-full object-cover object-top transition-transform duration-150"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                        <label className="px-3.5 py-2 bg-white text-[#172033] rounded-xl text-xs font-bold cursor-pointer shadow-md flex items-center gap-1.5">
                          <UploadCloud className="w-3.5 h-3.5 text-[#5665F5]" />
                          <span>Replace Photo</span>
                          <input type="file" accept="image/*" className="hidden" onChange={handleImageFileUpload} />
                        </label>
                        <button
                          type="button"
                          onClick={() => setMemberForm((prev) => ({ ...prev, avatar: '', avatarScale: 1 }))}
                          className="px-3.5 py-2 bg-rose-600 text-white rounded-xl text-xs font-bold shadow-md flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>

                    {/* Manual Maximize / Minimize Size Adjuster */}
                    <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#F6F5FF] border border-[#E9EAF2]">
                      <button
                        type="button"
                        onClick={() =>
                          setMemberForm((prev) => ({
                            ...prev,
                            avatarScale: Math.max(0.6, Math.round((prev.avatarScale - 0.1) * 100) / 100),
                          }))
                        }
                        title="Minimize"
                        className="w-7 h-7 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[#172033] hover:text-[#5665F5] flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="range"
                        min="0.6"
                        max="2.2"
                        step="0.05"
                        value={memberForm.avatarScale}
                        onChange={(e) =>
                          setMemberForm((prev) => ({
                            ...prev,
                            avatarScale: parseFloat(e.target.value),
                          }))
                        }
                        className="flex-1 accent-[#5665F5] cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setMemberForm((prev) => ({
                            ...prev,
                            avatarScale: Math.min(2.2, Math.round((prev.avatarScale + 0.1) * 100) / 100),
                          }))
                        }
                        title="Maximize"
                        className="w-7 h-7 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[#172033] hover:text-[#5665F5] flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-[11px] font-bold text-[#172033] tabular-nums w-10 text-right">
                        {Math.round(memberForm.avatarScale * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => setMemberForm((prev) => ({ ...prev, avatarScale: 1 }))}
                        title="Reset to 100%"
                        className="w-7 h-7 rounded-lg bg-white border border-[#E9EAF2] hover:border-[#5665F5] text-[#737B91] hover:text-[#5665F5] flex items-center justify-center shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCropModal({
                            isOpen: true,
                            imageSrc: memberForm.avatar,
                            target: 'form',
                            memberName: memberForm.name || 'Member',
                          })
                        }
                        title="Crop & Align Photo"
                        className="px-2.5 h-7 rounded-lg bg-[#5665F5] hover:bg-[#4351E8] text-white text-[11px] font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        <Crop className="w-3 h-3" />
                        <span>Crop &amp; Align</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center justify-center p-5 border-2 border-dashed border-[#5665F5]/40 rounded-2xl bg-[#F6F5FF] hover:bg-[#EDE9FE] transition-colors text-center">
                    <UploadCloud className="w-7 h-7 text-[#5665F5] mb-1.5" />
                    <span className="text-xs font-bold text-[#172033]">Click to Upload Photo from Device</span>
                    <span className="text-[10px] text-[#737B91] mt-0.5">PNG, JPG, WEBP up to 10MB</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageFileUpload} />
                  </label>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={memberForm.name}
                    onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Role / Specialization *</label>
                  <input
                    type="text"
                    required
                    value={memberForm.role}
                    onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
              </div>

              {/* Member Admin Portal Credentials */}
              <div className="p-3.5 rounded-2xl bg-[#F6F5FF] border border-[#5665F5]/20 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#5665F5] mb-1">Admin Portal Username</label>
                  <input
                    type="text"
                    placeholder="auto from name"
                    value={memberForm.username}
                    onChange={(e) => setMemberForm({ ...memberForm, username: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E9EAF2] bg-white text-xs font-mono text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#5665F5] mb-1">Admin Portal Password</label>
                  <input
                    type="text"
                    placeholder="e.g. Name@2026"
                    value={memberForm.password}
                    onChange={(e) => setMemberForm({ ...memberForm, password: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E9EAF2] bg-white text-xs font-mono text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">GitHub Profile Link *</label>
                  <input
                    type="url"
                    required
                    value={memberForm.githubUrl}
                    onChange={(e) => setMemberForm({ ...memberForm, githubUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">LinkedIn Profile Link</label>
                  <input
                    type="url"
                    value={memberForm.linkedinUrl}
                    onChange={(e) => setMemberForm({ ...memberForm, linkedinUrl: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Portfolio / Other Profile URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={memberForm.portfolioUrl}
                  onChange={(e) => setMemberForm({ ...memberForm, portfolioUrl: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Skills (comma-separated)</label>
                <input
                  type="text"
                  value={memberForm.skills}
                  onChange={(e) => setMemberForm({ ...memberForm, skills: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Bio / Summary</label>
                <textarea
                  rows={2}
                  value={memberForm.bio}
                  onChange={(e) => setMemberForm({ ...memberForm, bio: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div className="pt-3 border-t border-[#E9EAF2] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsMemberModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#737B91] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold shadow-md shadow-[#5665F5]/25 flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{editingMemberId ? 'Save Changes' : 'Add Member'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Service Card Add / Edit Modal */}
      {isServiceModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E9EAF2] space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9EAF2]">
              <h3 className="text-lg font-bold text-[#172033]">
                {editingServiceId ? 'Edit Service Card' : 'Add New Service Card'}
              </h3>
              <button
                type="button"
                onClick={() => setIsServiceModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F6F5FF] hover:bg-gray-200 flex items-center justify-center text-[#737B91] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveService} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Web Development, IoT Hardware, AI Automation"
                  value={serviceForm.name}
                  onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe what our core team builds in this service..."
                  value={serviceForm.description}
                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Card Icon</label>
                  <select
                    value={serviceForm.icon}
                    onChange={(e) => setServiceForm({ ...serviceForm, icon: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  >
                    {SERVICE_ICON_OPTIONS.map((opt) => (
                      <option key={opt.name} value={opt.name}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Icon Color Accent</label>
                  <select
                    value={serviceForm.gradient}
                    onChange={(e) => setServiceForm({ ...serviceForm, gradient: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  >
                    {GRADIENT_PRESETS.map((g) => (
                      <option key={g.value} value={g.value}>
                        {g.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E9EAF2] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsServiceModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#737B91] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold shadow-md shadow-[#5665F5]/25 flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{editingServiceId ? 'Update Card' : 'Publish Card'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Previous Done Project Add / Edit Modal */}
      {isPrevProjModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E9EAF2] space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#E9EAF2]">
              <h3 className="text-lg font-bold text-[#172033]">
                {editingPrevProjId ? 'Edit Delivered Website Project' : 'Add Delivered Website Project'}
              </h3>
              <button
                type="button"
                onClick={() => setIsPrevProjModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#F6F5FF] hover:bg-gray-200 flex items-center justify-center text-[#737B91] cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSavePrevProj} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Project / Client Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Friends Mobile, Karur Artist, Vinayaga Tiles"
                  value={prevProjForm.title}
                  onChange={(e) => setPrevProjForm({ ...prevProjForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Website URL (Front Page Link) *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. https://friendsmobile.co.in"
                  value={prevProjForm.url}
                  onChange={(e) => setPrevProjForm({ ...prevProjForm, url: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-mono text-[#5665F5] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
                <p className="text-[10px] text-[#737B91] mt-1">
                  Enter the website link — the front page preview will automatically show on the main website.
                </p>
              </div>

              {prevProjForm.url.trim() && (
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1.5">Front-Page Preview</label>
                  <div className="w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#F6F5FF] border border-[#E9EAF2]">
                    <img
                      src={
                        prevProjForm.customImage ||
                        `https://s0.wp.com/mshots/v1/${encodeURIComponent(
                          /^https?:\/\//i.test(prevProjForm.url.trim())
                            ? prevProjForm.url.trim()
                            : `https://${prevProjForm.url.trim()}`
                        )}?w=1000`
                      }
                      alt="Website Front Page Preview"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Category</label>
                <input
                  type="text"
                  placeholder="e.g. E-Commerce, Creative Portfolio, Business Website"
                  value={prevProjForm.category}
                  onChange={(e) => setPrevProjForm({ ...prevProjForm, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">Short Description</label>
                <textarea
                  rows={2}
                  placeholder="Briefly describe what was built for this client..."
                  value={prevProjForm.description}
                  onChange={(e) => setPrevProjForm({ ...prevProjForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1">
                  Optional Custom Front-Page Image (Leave empty for auto website preview)
                </label>
                <div className="flex items-center gap-2">
                  <label className="px-3.5 py-2 rounded-xl bg-[#F6F5FF] hover:bg-[#EDE9FE] text-[#5665F5] text-xs font-bold border border-[#5665F5]/20 cursor-pointer flex items-center gap-1.5">
                    <UploadCloud className="w-4 h-4" />
                    <span>{prevProjForm.customImage ? 'Replace Image' : 'Upload Screenshot'}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={handlePrevProjImageUpload} />
                  </label>
                  {prevProjForm.customImage && (
                    <button
                      type="button"
                      onClick={() => setPrevProjForm((prev) => ({ ...prev, customImage: '' }))}
                      className="px-3 py-2 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold border border-rose-200 cursor-pointer"
                    >
                      Use Auto Preview
                    </button>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E9EAF2] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsPrevProjModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#737B91] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold shadow-md shadow-[#5665F5]/25 flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{editingPrevProjId ? 'Update Project' : 'Publish to Main Page'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Photo Crop & Size Alignment Modal */}
      <PhotoCropModal
        isOpen={cropModal.isOpen}
        imageSrc={cropModal.imageSrc}
        title={`Crop & Align — ${cropModal.memberName || 'Team Photo'}`}
        onClose={() => setCropModal({ isOpen: false, imageSrc: '', target: 'card' })}
        onApplyCrop={handleApplyCrop}
      />
    </div>
  );
}
