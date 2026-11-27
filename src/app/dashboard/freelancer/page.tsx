'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  User,
  Code2,
  FolderGit2,
  Search,
  FileCheck,
  Briefcase,
  CheckCircle2,
  MessageSquare,
  Bell,
  DollarSign,
  Star,
  Settings,
  Plus,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Clock,
  Send
} from 'lucide-react';

export default function FreelancerDashboard() {
  const {
    currentUser,
    projects,
    applications,
    notifications,
    reviews,
    submitMilestoneWork,
    toggleSaveProject
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'profile' | 'skills' | 'portfolio' | 'applications' | 'active' | 'earnings' | 'reviews' | 'settings'
  >('overview');

  // Freelancer profile edit state
  const [bio, setBio] = useState(currentUser.bio);
  const [title, setTitle] = useState(currentUser.title);
  const [hourlyRate, setHourlyRate] = useState(currentUser.hourlyRate || 95);
  const [newSkill, setNewSkill] = useState('');
  const [skillsList, setSkillsList] = useState<string[]>(currentUser.skills);
  const [profileSaved, setProfileSaved] = useState(false);

  // Milestone deliverable modal
  const [selectedMilestone, setSelectedMilestone] = useState<{ projectId: string; milestoneId: string } | null>(null);
  const [deliverableNotes, setDeliverableNotes] = useState('');
  const [deliverableSuccess, setDeliverableSuccess] = useState(false);

  // Data queries
  const myApplications = applications.filter(a => a.freelancerId === currentUser.id);
  const myActiveProjects = projects.filter(p => p.selectedFreelancerId === currentUser.id && p.status === 'In Progress');
  const myCompletedProjects = projects.filter(p => p.selectedFreelancerId === currentUser.id && p.status === 'Completed');
  const myReviews = reviews.filter(r => r.targetId === currentUser.id);

  const handleAddSkill = () => {
    if (newSkill.trim() && !skillsList.includes(newSkill.trim())) {
      setSkillsList([...skillsList, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setSkillsList(skillsList.filter(s => s !== skill));
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    currentUser.bio = bio;
    currentUser.title = title;
    currentUser.hourlyRate = hourlyRate;
    currentUser.skills = skillsList;
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleSubmitMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMilestone) return;

    submitMilestoneWork(
      selectedMilestone.projectId,
      selectedMilestone.milestoneId,
      deliverableNotes || 'Pull request submitted with 98% test coverage.'
    );

    setDeliverableSuccess(true);
    setTimeout(() => {
      setSelectedMilestone(null);
      setDeliverableSuccess(false);
      setDeliverableNotes('');
    }, 1500);
  };

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-[#5665F5]/30 flex-shrink-0">
              <Image
                src={currentUser.avatar}
                alt={currentUser.name}
                width={64}
                height={64}
                className="w-full h-full object-cover"
                unoptimized
              />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#172033]">
                  {currentUser.name}
                </h1>
                <ShieldCheck className="w-5 h-5 text-[#5665F5]" />
                <span className="text-[10px] bg-[#DFF7FF] text-[#5665F5] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Freelancer Lead
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#737B91] font-medium">{currentUser.title}</p>
              <div className="flex items-center gap-3 mt-1 text-xs text-[#737B91]">
                <span className="flex items-center text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 mr-1" />
                  {currentUser.rating} ({currentUser.reviewsCount} reviews)
                </span>
                <span>• {currentUser.location}</span>
                <span className="text-emerald-600 font-semibold">• {currentUser.availability}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/projects"
              className="px-5 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-[#5665F5]/25 transition-all"
            >
              <Search className="w-4 h-4" />
              <span>Find New Projects</span>
            </Link>
            <Link
              href="/dashboard/messages"
              className="px-4 py-2.5 rounded-xl bg-[#F6F5FF] hover:bg-[#EDE9FE] text-[#5665F5] text-xs font-semibold border border-[#5665F5]/20 transition-all flex items-center gap-1.5"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Messages</span>
            </Link>
          </div>
        </div>

        {/* Dashboard Tabs & Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Navigation Sidebar */}
          <div className="bg-white rounded-3xl p-4 border border-[#E9EAF2] shadow-sm space-y-1 h-fit">
            <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#737B91]">
              Freelancer Menu
            </div>
            {[
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'profile', label: 'My Profile', icon: User },
              { id: 'skills', label: 'My Skills', icon: Code2 },
              { id: 'portfolio', label: 'My Portfolio', icon: FolderGit2 },
              { id: 'applications', label: 'My Applications', icon: FileCheck, count: myApplications.length },
              { id: 'active', label: 'Active Projects', icon: Briefcase, count: myActiveProjects.length },
              { id: 'earnings', label: 'Earnings & Payouts', icon: DollarSign },
              { id: 'reviews', label: 'Reviews & Feedback', icon: Star, count: myReviews.length },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-[#5665F5] text-white shadow-md shadow-[#5665F5]/20'
                      : 'text-[#172033] hover:bg-[#F6F5FF] hover:text-[#5665F5]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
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

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* 1. OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* 5 Stats Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
                    <span className="text-[11px] font-semibold text-[#737B91] block">Total Earnings</span>
                    <span className="text-2xl font-black text-[#172033]">
                      ${(currentUser.earnings || 84200).toLocaleString()}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-bold block mt-1">+14% this month</span>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
                    <span className="text-[11px] font-semibold text-[#737B91] block">Active Projects</span>
                    <span className="text-2xl font-black text-[#5665F5]">
                      {myActiveProjects.length || 2}
                    </span>
                    <span className="text-[10px] text-[#737B91] block mt-1">In progress milestones</span>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
                    <span className="text-[11px] font-semibold text-[#737B91] block">Completed</span>
                    <span className="text-2xl font-black text-emerald-600">
                      {currentUser.completedProjects}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-bold block mt-1">100% on time</span>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
                    <span className="text-[11px] font-semibold text-[#737B91] block">Applications</span>
                    <span className="text-2xl font-black text-[#172033]">
                      {myApplications.length}
                    </span>
                    <span className="text-[10px] text-[#5665F5] font-bold block mt-1">Pending review</span>
                  </div>
                </div>

                {/* Active Milestones Tracker */}
                <div className="bg-white rounded-3xl p-6 border border-[#E9EAF2] shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-base text-[#172033]">Active Engineering Contracts</h3>
                      <p className="text-xs text-[#737B91]">Submit deliverables for client approval</p>
                    </div>
                    <Link href="/projects" className="text-xs font-bold text-[#5665F5] hover:underline">
                      Find More →
                    </Link>
                  </div>

                  {myActiveProjects.length === 0 ? (
                    <div className="py-8 text-center text-xs text-[#737B91]">
                      No active projects right now. Apply to open projects in the marketplace!
                    </div>
                  ) : (
                    myActiveProjects.map(project => (
                      <div key={project.id} className="p-5 rounded-2xl bg-[#F6F5FF]/40 border border-[#E9EAF2] space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold bg-[#5665F5] text-white px-2 py-0.5 rounded-md">
                              {project.category}
                            </span>
                            <h4 className="font-bold text-sm text-[#172033] mt-1">{project.title}</h4>
                            <p className="text-xs text-[#737B91]">Client: {project.clientName} ({project.clientCompany})</p>
                          </div>
                          <div className="text-right">
                            <span className="text-base font-extrabold text-[#172033]">
                              ₹{project.minBudget.toLocaleString('en-IN')} - ₹{project.maxBudget.toLocaleString('en-IN')}
                            </span>
                            <span className="text-[11px] text-[#737B91] block">Progress: {project.progressPercent || 65}%</span>
                          </div>
                        </div>

                        {/* Milestones */}
                        {project.milestones && (
                          <div className="pt-2 space-y-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#172033]">Milestones:</span>
                            {project.milestones.map((m) => (
                              <div key={m.id} className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#E9EAF2] text-xs">
                                <div>
                                  <span className="font-semibold text-[#172033]">{m.title}</span>
                                  <span className="text-[11px] text-[#737B91] block">₹{m.amount.toLocaleString('en-IN')} • Due {m.dueDate}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                                    m.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : m.status === 'submitted' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                                  }`}>
                                    {m.status}
                                  </span>

                                  {m.status !== 'approved' && (
                                    <button
                                      onClick={() => setSelectedMilestone({ projectId: project.id, milestoneId: m.id })}
                                      className="px-3 py-1 bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-semibold rounded-lg shadow-sm"
                                    >
                                      Submit Work
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* 2. PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
                <div>
                  <h3 className="font-bold text-lg text-[#172033]">My Developer Profile</h3>
                  <p className="text-xs text-[#737B91]">Keep your profile up to date for client discovery</p>
                </div>

                {profileSaved && (
                  <div className="p-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-semibold">
                    ✓ Profile saved successfully!
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">Professional Title</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-medium text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">Hourly Rate ($/hr)</label>
                    <input
                      type="number"
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-medium text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">Professional Bio</label>
                    <textarea
                      rows={4}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-medium text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold rounded-xl shadow-md shadow-[#5665F5]/25"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {/* 3. SKILLS TAB */}
            {activeTab === 'skills' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
                <div>
                  <h3 className="font-bold text-lg text-[#172033]">Technical Skills & Stacks</h3>
                  <p className="text-xs text-[#737B91]">Add programming languages, frameworks, and tools</p>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a new skill (e.g. GraphQL, LangGraph, Rust)..."
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                  />
                  <button
                    onClick={handleAddSkill}
                    className="px-5 py-2.5 bg-[#5665F5] text-white text-xs font-bold rounded-xl"
                  >
                    Add
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {skillsList.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F6F5FF] text-[#5665F5] text-xs font-semibold border border-[#5665F5]/20"
                    >
                      {skill}
                      <button
                        onClick={() => handleRemoveSkill(skill)}
                        className="text-gray-400 hover:text-red-500"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 4. APPLICATIONS TAB */}
            {activeTab === 'applications' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-4">
                <div>
                  <h3 className="font-bold text-lg text-[#172033]">My Submitted Proposals</h3>
                  <p className="text-xs text-[#737B91]">Track the status of your applications</p>
                </div>

                <div className="space-y-3">
                  {myApplications.map((app) => (
                    <div key={app.id} className="p-4 rounded-2xl bg-[#F6F5FF]/50 border border-[#E9EAF2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-xs text-[#172033]">{app.projectTitle}</h4>
                        <p className="text-[11px] text-[#737B91] mt-0.5 line-clamp-1 italic">&ldquo;{app.coverLetter}&rdquo;</p>
                        <span className="text-[10px] text-[#737B91] block mt-1">Submitted {app.submittedAt}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-[#172033]">₹{app.bidAmount.toLocaleString('en-IN')}</span>
                        <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${
                          app.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. EARNINGS TAB */}
            {activeTab === 'earnings' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-[#172033]">Earnings & Wallet</h3>
                    <p className="text-xs text-[#737B91]">Manage payouts and download tax invoices</p>
                  </div>
                  <Link
                    href="/dashboard/earnings"
                    className="px-4 py-2 bg-[#5665F5] text-white text-xs font-bold rounded-xl"
                  >
                    View Ledger & Invoices →
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                    <span className="text-[11px] text-[#737B91] font-semibold">Available Balance</span>
                    <div className="text-2xl font-black text-[#172033] mt-1">₹2,35,000</div>
                    <button className="mt-3 px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-lg shadow-sm">
                      Withdraw to Bank / UPI
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                    <span className="text-[11px] text-[#737B91] font-semibold">Pending Milestones</span>
                    <div className="text-2xl font-black text-[#5665F5] mt-1">₹5,80,000</div>
                    <span className="text-[10px] text-[#737B91] block mt-1">Pending milestone reviews</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                    <span className="text-[11px] text-[#737B91] font-semibold">Total Volume (₹ INR)</span>
                    <div className="text-2xl font-black text-emerald-600 mt-1">₹{(currentUser.earnings || 842000).toLocaleString('en-IN')}</div>
                    <span className="text-[10px] text-emerald-600 font-bold block mt-1">Settled in INR</span>
                  </div>
                </div>
              </div>
            )}

            {/* 6. REVIEWS & OTHER TABS */}
            {(activeTab === 'reviews' || activeTab === 'settings' || activeTab === 'portfolio' || activeTab === 'active') && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-4">
                <h3 className="font-bold text-lg text-[#172033]">
                  {activeTab === 'reviews' && 'Client Reviews & Testimonials'}
                  {activeTab === 'portfolio' && 'Featured Engineering Portfolio'}
                  {activeTab === 'active' && 'Active Software Deliverables'}
                  {activeTab === 'settings' && 'Account & Payout Settings'}
                </h3>
                {myReviews.map(r => (
                  <div key={r.id} className="p-4 rounded-2xl bg-[#F6F5FF]/50 border border-[#E9EAF2] space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-[#172033]">{r.authorName}</span>
                      <div className="flex items-center text-amber-500 text-xs font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 mr-1" />
                        {r.rating}.0
                      </div>
                    </div>
                    <p className="text-xs text-[#737B91] italic">&ldquo;{r.comment}&rdquo;</p>
                    <span className="text-[10px] text-[#737B91] block">{r.projectTitle} • {r.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Deliverable submission modal */}
      {selectedMilestone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#E9EAF2] p-6">
            {deliverableSuccess ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                <h4 className="font-bold text-base text-[#172033]">Deliverable Submitted!</h4>
                <p className="text-xs text-[#737B91] mt-1">The client has been notified to review and release funds.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitMilestone} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E9EAF2]">
                  <h4 className="font-bold text-sm text-[#172033]">Submit Milestone Deliverable</h4>
                  <button type="button" onClick={() => setSelectedMilestone(null)} className="text-gray-400">✕</button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1">
                    Deliverable Details (Pull request links, staging URL, notes)
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="e.g. Deployed to staging at https://staging.myapp.com. Automated test suite passed 42/42 tests. Pull request #14 opened for review."
                    value={deliverableNotes}
                    onChange={(e) => setDeliverableNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedMilestone(null)}
                    className="px-4 py-2 border rounded-xl text-xs text-gray-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold rounded-xl shadow-md"
                  >
                    Submit for Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
