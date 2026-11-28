'use client';

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { TeamTask } from '@/types';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Briefcase,
  ClipboardList,
  Code2,
  Globe,
  ExternalLink,
  Save,
  Camera,
  User as UserIcon,
  LogOut,
  AlertCircle,
  Sparkles,
  Link2
} from 'lucide-react';

export default function TeamAdminDashboard() {
  const navigate = useNavigate();
  const {
    currentUser,
    teamMembers,
    updateTeamMember,
    teamTasks,
    updateTeamTask,
    projects,
    updateProject,
    logoutUser,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'tasks' | 'orders' | 'profile'>('tasks');
  const [notice, setNotice] = useState('');

  // Identify current team member profile
  const activeMember = teamMembers.find(
    (m) =>
      m.id === currentUser.teamMemberId ||
      m.name.toLowerCase() === currentUser.name.toLowerCase()
  );

  // Task notes/deliverable edit state keyed by taskId
  const [deliverableEdits, setDeliverableEdits] = useState<Record<string, { url: string; notes: string }>>({});

  // Profile form state (synced to activeMember when present)
  const [profileForm, setProfileForm] = useState({
    name: activeMember?.name || currentUser.name,
    role: activeMember?.role || currentUser.title,
    githubUrl: activeMember?.githubUrl || 'https://github.com',
    linkedinUrl: activeMember?.linkedinUrl || 'https://linkedin.com',
    portfolioUrl: activeMember?.portfolioUrl || '',
    skills: activeMember?.skills.join(', ') || '',
    bio: activeMember?.bio || '',
    phone: activeMember?.phone || '',
  });

  // Access guard: Must be signed in as Team Member Admin (or Super Admin inspecting)
  if (currentUser.role !== 'admin' || (!activeMember && !currentUser.isSuperAdmin)) {
    return (
      <div className="min-h-screen bg-[#F6F5FF] py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#E9EAF2] shadow-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#F6F5FF] text-[#5665F5] flex items-center justify-center mx-auto border border-[#5665F5]/20">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#172033]">Team Admin Access Required</h1>
            <p className="text-xs text-[#737B91] mt-1.5 leading-relaxed">
              Please sign in through the Unified Admin Portal using your assigned Team Member Username &amp; Password to view your tasks and client orders.
            </p>
          </div>
          <Link
            to="/login"
            className="w-full py-3 rounded-2xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#5665F5]/25"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Sign In via Login Page</span>
          </Link>
        </div>
      </div>
    );
  }

  const targetMember = activeMember || teamMembers[0];
  const myTasks = targetMember
    ? teamTasks.filter((t) => t.assignedToId === targetMember.id)
    : [];
  const myProjects = targetMember
    ? projects.filter((p) => p.assignedTeamMemberId === targetMember.id)
    : [];

  const pendingCount = myTasks.filter((t) => t.status === 'Pending').length;
  const inProgressCount = myTasks.filter((t) => t.status === 'In Progress' || t.status === 'Under Review').length;
  const completedCount = myTasks.filter((t) => t.status === 'Completed').length;

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const handleStatusChange = (taskId: string, status: TeamTask['status']) => {
    updateTeamTask(taskId, { status });
    showNotice(`Task status updated to "${status}" — synced with Super Admin.`);
  };

  const handleSaveTaskDeliverable = (task: TeamTask) => {
    const edit = deliverableEdits[task.id];
    updateTeamTask(task.id, {
      deliverableUrl: edit?.url !== undefined ? edit.url : task.deliverableUrl,
      memberNotes: edit?.notes !== undefined ? edit.notes : task.memberNotes,
    });
    showNotice(`Deliverable & work notes saved for "${task.title}"!`);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !targetMember) return;
    if (file.size > 10 * 1024 * 1024) {
      alert('Photo size must be under 10MB.');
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
          updateTeamMember(targetMember.id, { avatar: canvas.toDataURL('image/jpeg', 0.85) });
          showNotice('Profile photo updated and synced to website!');
        }
      };
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetMember) return;
    updateTeamMember(targetMember.id, {
      name: profileForm.name,
      role: profileForm.role,
      githubUrl: profileForm.githubUrl,
      linkedinUrl: profileForm.linkedinUrl,
      portfolioUrl: profileForm.portfolioUrl,
      skills: profileForm.skills.split(',').map((s) => s.trim()).filter(Boolean),
      bio: profileForm.bio,
      phone: profileForm.phone,
    });
    showNotice('Your public team profile & links have been saved!');
  };

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-5 sm:py-8 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
        {/* Top Team Admin Header */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 border border-[#E9EAF2] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-[#5665F5]/30 bg-[#F6F5FF] flex items-center justify-center shrink-0">
              {targetMember?.avatar ? (
                <img
                  src={targetMember.avatar}
                  alt={targetMember.name}
                  style={{
                    transform: `scale(${targetMember.avatarScale ?? 1})`,
                    transformOrigin: 'center top',
                  }}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <UserIcon className="w-8 h-8 text-[#5665F5]" />
              )}
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-[10px] font-bold uppercase tracking-wider mb-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Core Team Admin Workspace</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#172033]">
                {targetMember?.name}
              </h1>
              <p className="text-xs sm:text-sm text-[#737B91] font-medium">
                {targetMember?.role} • ID: <span className="font-mono font-bold text-[#5665F5]">{targetMember?.username}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {currentUser.isSuperAdmin && (
              <Link
                to="/dashboard/admin"
                className="px-4 py-2 rounded-xl bg-[#172033] text-white text-xs font-bold flex items-center gap-1.5"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Back to Super Admin</span>
              </Link>
            )}
            <Link
              to="/"
              className="px-4 py-2 rounded-xl bg-[#F6F5FF] hover:bg-[#EDE9FE] text-[#5665F5] text-xs font-bold border border-[#5665F5]/20 transition-all"
            >
              View Live Website
            </Link>
            <button
              type="button"
              onClick={() => {
                logoutUser();
                navigate('/login');
              }}
              className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold border border-rose-200 flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {notice && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl text-xs font-semibold flex items-center gap-2 shadow-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{notice}</span>
          </div>
        )}

        {/* 4 Summary Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
            <span className="text-[11px] font-semibold text-[#737B91] block">Assigned Tasks</span>
            <span className="text-2xl font-black text-[#172033]">{myTasks.length}</span>
            <span className="text-[10px] text-[#5665F5] font-bold block mt-1">Assigned by Super Admin</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
            <span className="text-[11px] font-semibold text-[#737B91] block">Active / In Progress</span>
            <span className="text-2xl font-black text-[#5665F5]">{inProgressCount}</span>
            <span className="text-[10px] text-[#737B91] block mt-1">{pendingCount} awaiting start</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
            <span className="text-[11px] font-semibold text-[#737B91] block">Completed Tasks</span>
            <span className="text-2xl font-black text-emerald-600">{completedCount}</span>
            <span className="text-[10px] text-emerald-600 font-bold block mt-1">Synced with studio tracker</span>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
            <span className="text-[11px] font-semibold text-[#737B91] block">Client Orders Assigned</span>
            <span className="text-2xl font-black text-[#7C66F5]">{myProjects.length}</span>
            <span className="text-[10px] text-[#737B91] block mt-1">Direct studio deliveries</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-1.5 sm:gap-2 p-1.5 bg-white rounded-2xl border border-[#E9EAF2] w-full sm:w-fit shadow-xs">
          {[
            { id: 'tasks', label: 'My Assigned Tasks', icon: ClipboardList, count: myTasks.length },
            { id: 'orders', label: 'Assigned Client Orders', icon: Briefcase, count: myProjects.length },
            { id: 'profile', label: 'My Profile, Photo & GitHub', icon: UserIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 sm:py-2 rounded-xl text-xs font-bold transition-all cursor-pointer w-full sm:w-auto ${
                  isActive
                    ? 'bg-[#5665F5] text-white shadow-md shadow-[#5665F5]/25'
                    : 'text-[#172033] hover:text-[#5665F5] hover:bg-[#F6F5FF]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </span>
                {tab.count !== undefined && (
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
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

        {/* TAB 1: MY ASSIGNED TASKS */}
        {activeTab === 'tasks' && (
          <div className="bg-white rounded-3xl p-4 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-5">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#172033] flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-[#5665F5] shrink-0" />
                <span>Tasks Assigned by Super Admin</span>
              </h2>
              <p className="text-xs text-[#737B91] mt-1 leading-relaxed">
                Update your task progress, add your GitHub / Drive deliverable link, and submit work notes directly to the Super Admin.
              </p>
            </div>

            {myTasks.length === 0 ? (
              <div className="p-6 sm:p-10 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-center space-y-2">
                <Sparkles className="w-8 h-8 text-[#5665F5] mx-auto" />
                <h3 className="text-sm font-bold text-[#172033]">No Tasks Assigned Yet</h3>
                <p className="text-xs text-[#737B91]">
                  Any task or sprint assigned to {targetMember?.name} by the Super Admin will appear here immediately.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {myTasks.map((task) => {
                  const currentUrl = deliverableEdits[task.id]?.url ?? task.deliverableUrl ?? '';
                  const currentNotes = deliverableEdits[task.id]?.notes ?? task.memberNotes ?? '';

                  return (
                    <div
                      key={task.id}
                      className="p-5 rounded-2xl bg-[#F6F5FF]/50 border border-[#E9EAF2] space-y-4"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                        <div className="space-y-1.5 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                                task.priority === 'Urgent'
                                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                                  : task.priority === 'High'
                                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                                  : 'bg-blue-50 text-blue-700 border-blue-200'
                              }`}
                            >
                              {task.priority} Priority
                            </span>
                            <span className="text-[11px] text-[#737B91] flex items-center gap-1">
                              <Clock className="w-3 h-3 text-[#5665F5]" />
                              Due: <strong className="text-[#172033]">{task.dueDate}</strong>
                            </span>
                            {task.projectTitle && (
                              <span className="text-[10px] font-semibold bg-white px-2.5 py-0.5 rounded-full border border-[#E9EAF2] text-[#5665F5]">
                                Project: {task.projectTitle}
                              </span>
                            )}
                          </div>

                          <h3 className="text-base font-bold text-[#172033] pt-1">{task.title}</h3>
                          <p className="text-xs text-[#737B91] leading-relaxed">{task.description}</p>
                        </div>

                        <div className="flex flex-col sm:items-end gap-2 shrink-0">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-[#737B91]">
                            Work Status
                          </label>
                          <select
                            value={task.status}
                            onChange={(e) => handleStatusChange(task.id, e.target.value as TeamTask['status'])}
                            className="px-3.5 py-2 rounded-xl border border-[#E9EAF2] bg-white text-xs font-bold text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none cursor-pointer"
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                      </div>

                      {/* Deliverable URL & Work Notes */}
                      <div className="p-4 rounded-xl bg-white border border-[#E9EAF2] grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                        <div className="md:col-span-5">
                          <label className="block text-[10px] font-bold text-[#172033] uppercase tracking-wider mb-1">
                            Deliverable Link (GitHub PR / Demo / Drive)
                          </label>
                          <div className="relative">
                            <Link2 className="w-3.5 h-3.5 text-[#737B91] absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                              type="url"
                              placeholder="https://github.com/..."
                              value={currentUrl}
                              onChange={(e) =>
                                setDeliverableEdits((prev) => ({
                                  ...prev,
                                  [task.id]: { url: e.target.value, notes: currentNotes },
                                }))
                              }
                              className="w-full pl-8 pr-3 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                            />
                          </div>
                        </div>

                        <div className="md:col-span-5">
                          <label className="block text-[10px] font-bold text-[#172033] uppercase tracking-wider mb-1">
                            Progress Notes for Super Admin
                          </label>
                          <input
                            type="text"
                            placeholder="Share progress update or blockers..."
                            value={currentNotes}
                            onChange={(e) =>
                              setDeliverableEdits((prev) => ({
                                ...prev,
                                [task.id]: { url: currentUrl, notes: e.target.value },
                              }))
                            }
                            className="w-full px-3 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <button
                            type="button"
                            onClick={() => handleSaveTaskDeliverable(task)}
                            className="w-full py-2 px-3 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>Save</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ASSIGNED CLIENT ORDERS */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-5">
            <div>
              <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#5665F5]" />
                <span>Assigned Client Project Orders</span>
              </h2>
              <p className="text-xs text-[#737B91] mt-0.5">
                Client project orders assigned to you. Update live completion percentage so Client &amp; Super Admin dashboards stay in sync.
              </p>
            </div>

            {myProjects.length === 0 ? (
              <div className="p-10 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-center space-y-2">
                <AlertCircle className="w-8 h-8 text-[#5665F5] mx-auto" />
                <h3 className="text-sm font-bold text-[#172033]">No Client Orders Assigned Yet</h3>
                <p className="text-xs text-[#737B91]">
                  Once the Super Admin assigns a client order to {targetMember?.name}, it will show here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {myProjects.map((project) => (
                  <div
                    key={project.id}
                    className="p-5 rounded-2xl bg-[#F6F5FF]/50 border border-[#E9EAF2] space-y-4"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-mono text-[10px] font-bold text-[#5665F5] bg-white px-2 py-0.5 rounded border border-[#5665F5]/20">
                            ORDER #{project.id.toUpperCase()}
                          </span>
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {project.category}
                          </span>
                          <span className="text-[11px] text-[#737B91]">• Client: {project.clientName}</span>
                        </div>
                        <h3 className="text-base font-bold text-[#172033]">{project.title}</h3>
                        <p className="text-xs text-[#737B91] mt-1">{project.description}</p>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-sm font-extrabold text-emerald-700 block">
                          ₹{project.minBudget.toLocaleString('en-IN')} - ₹{project.maxBudget.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[11px] text-[#737B91] block mt-0.5">
                          Deadline: {project.deadline}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white border border-[#E9EAF2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3 flex-1">
                        <span className="text-xs font-bold text-[#172033] whitespace-nowrap">
                          Progress: {project.progressPercent || 0}%
                        </span>
                        <input
                          type="range"
                          min={0}
                          max={100}
                          step={5}
                          value={project.progressPercent || 0}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            updateProject(project.id, {
                              progressPercent: val,
                              status: val === 100 ? 'Completed' : val >= 80 ? 'Under Review' : 'In Progress',
                            });
                            showNotice(`Progress updated to ${val}% for "${project.title}"`);
                          }}
                          className="flex-1 accent-[#5665F5] cursor-pointer"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={project.status}
                          onChange={(e) => {
                            updateProject(project.id, { status: e.target.value as any });
                            showNotice(`Order status changed to ${e.target.value}`);
                          }}
                          className="px-3 py-1.5 rounded-xl border border-[#E9EAF2] bg-[#F6F5FF] text-xs font-bold text-[#172033] cursor-pointer"
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Under Review">Under Review</option>
                          <option value="Completed">Completed</option>
                        </select>
                        <Link
                          to={`/projects/${project.id}`}
                          className="px-3 py-1.5 rounded-xl border border-[#E9EAF2] hover:bg-[#F6F5FF] text-xs font-bold text-[#5665F5]"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: MY PROFILE, PHOTO & SOCIAL LINKS */}
        {activeTab === 'profile' && targetMember && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#172033] flex items-center gap-2">
                <UserIcon className="w-5 h-5 text-[#5665F5]" />
                <span>My Team Profile, Photo &amp; GitHub Links</span>
              </h2>
              <p className="text-xs text-[#737B91] mt-0.5">
                Any photo or profile updates you save here update directly on the public website and Super Admin team roster.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Photo Upload Column */}
              <div className="lg:col-span-4 space-y-3">
                <div className="relative w-full h-72 rounded-2xl overflow-hidden bg-[#F6F5FF] border border-[#E9EAF2] flex items-center justify-center">
                  {targetMember.avatar ? (
                    <img
                      src={targetMember.avatar}
                      alt={targetMember.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="text-center p-4 space-y-2">
                      <UserIcon className="w-12 h-12 text-[#5665F5]/60 mx-auto" />
                      <span className="text-xs font-bold text-[#172033] block">{targetMember.name}</span>
                    </div>
                  )}
                </div>

                <label className="w-full py-2.5 px-4 rounded-xl bg-[#F6F5FF] hover:bg-[#5665F5] text-[#5665F5] hover:text-white border border-[#5665F5]/30 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors">
                  <Camera className="w-4 h-4" />
                  <span>{targetMember.avatar ? 'Change Profile Photo' : 'Upload Profile Photo'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                </label>
              </div>

              {/* Form Column */}
              <form onSubmit={handleSaveProfile} className="lg:col-span-8 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">Full Name</label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">Specialization Role</label>
                    <input
                      type="text"
                      value={profileForm.role}
                      onChange={(e) => setProfileForm({ ...profileForm, role: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">GitHub Profile Link</label>
                    <input
                      type="url"
                      value={profileForm.githubUrl}
                      onChange={(e) => setProfileForm({ ...profileForm, githubUrl: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#172033] mb-1">LinkedIn Profile Link</label>
                    <input
                      type="url"
                      value={profileForm.linkedinUrl}
                      onChange={(e) => setProfileForm({ ...profileForm, linkedinUrl: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Portfolio / Other URL</label>
                  <input
                    type="url"
                    value={profileForm.portfolioUrl}
                    onChange={(e) => setProfileForm({ ...profileForm, portfolioUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Skills (comma-separated)</label>
                  <input
                    type="text"
                    value={profileForm.skills}
                    onChange={(e) => setProfileForm({ ...profileForm, skills: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">Bio</label>
                  <textarea
                    rows={3}
                    value={profileForm.bio}
                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold shadow-md shadow-[#5665F5]/25 flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Profile Changes</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
