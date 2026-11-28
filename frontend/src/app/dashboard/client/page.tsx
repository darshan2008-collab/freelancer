'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  LayoutDashboard,
  PlusCircle,
  FolderKanban,
  Users,
  FileCheck,
  UserCheck,
  Briefcase,
  MessageSquare,
  CreditCard,
  Star,
  Settings,
  CheckCircle2,
  Clock,
  ArrowRight,
  ShieldCheck,
  Check,
  X
} from 'lucide-react';

export default function ClientDashboard() {
  const {
    currentUser,
    projects,
    applications,
    transactions,
    reviews,
    teamMembers,
    acceptApplication,
    rejectApplication,
    approveMilestone,
    addReview
  } = useApp();

  const [activeTab, setActiveTab] = useState<
    'overview' | 'projects' | 'payments' | 'reviews' | 'settings'
  >('overview');

  // Review modal state
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewProjectId, setReviewProjectId] = useState('');
  const [reviewTargetName, setReviewTargetName] = useState(teamMembers[0]?.name || 'Darshan');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const clientProjects = projects.filter(p => p.clientId === currentUser.id || currentUser.role === 'client');
  const inProgressProjects = clientProjects.filter(p => p.status === 'In Progress' || p.status === 'Under Review');

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const targetProject = clientProjects.find(p => p.id === reviewProjectId) || clientProjects[0];
    addReview({
      projectId: targetProject?.id || 'proj-1',
      projectTitle: targetProject?.title || 'Studio Engineering Project',
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      authorRole: 'client',
      targetId: 'team-1',
      targetName: reviewTargetName,
      rating: reviewRating,
      comment: reviewComment || 'Outstanding studio delivery, clean execution, and great communication.'
    });

    setReviewSubmitted(true);
    setTimeout(() => {
      setReviewModalOpen(false);
      setReviewSubmitted(false);
      setReviewComment('');
    }, 1500);
  };

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-[#5665F5]/30 bg-gradient-to-br from-[#5665F5] to-[#8B5CF6] flex items-center justify-center text-white font-extrabold text-xl flex-shrink-0">
              {currentUser.avatar ? (
                <Image
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              ) : (
                <span>{(currentUser.name || 'C').charAt(0).toUpperCase()}</span>
              )}
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#172033]">
                  {currentUser.name}
                </h1>
                <ShieldCheck className="w-5 h-5 text-[#5665F5]" />
                <span className="text-[10px] bg-[#DFF7FF] text-[#5665F5] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Verified Client
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#737B91] font-medium">{currentUser.title} • {currentUser.company || 'Client Account'}</p>
              <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-[#737B91]">
                <span className="flex items-center text-amber-500 font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500 mr-1" />
                  {currentUser.rating} Client Rating
                </span>
                <span>• ₹{(currentUser.spent ?? 0).toLocaleString('en-IN')} Spent</span>
                <span className="text-emerald-600 font-semibold">• Scope-Based ₹ INR Billing</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/projects/new"
              className="px-5 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-[#5665F5]/25 transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Place New Project</span>
            </Link>
            <Link
              href="/categories"
              className="px-4 py-2.5 rounded-xl bg-[#F6F5FF] hover:bg-[#EDE9FE] text-[#5665F5] text-xs font-semibold border border-[#5665F5]/20 transition-all flex items-center gap-1.5"
            >
              <Users className="w-4 h-4" />
              <span>View Our Services</span>
            </Link>
          </div>
        </div>

        {/* Dashboard Menu & Body */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Navigation Sidebar */}
          <div className="bg-white rounded-3xl p-4 border border-[#E9EAF2] shadow-sm space-y-1 h-fit">
            <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#737B91]">
              Client Navigation
            </div>
            {[
              { id: 'overview', label: 'Overview', icon: LayoutDashboard },
              { id: 'projects', label: 'My Orders & Projects', icon: FolderKanban, count: clientProjects.length },
              { id: 'payments', label: 'Quotes & Invoices (₹ INR)', icon: CreditCard },
              { id: 'reviews', label: 'Client Reviews', icon: Star, count: reviews.length },
              { id: 'settings', label: 'Account Settings', icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${isActive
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
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-[#F6F5FF] text-[#5665F5]'
                        }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* 4 Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
                    <span className="text-[11px] font-semibold text-[#737B91] block">Total Spent</span>
                    <span className="text-2xl font-black text-[#172033]">
                      ₹{(currentUser.spent ?? 0).toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-bold block mt-1">All payments in ₹ INR</span>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
                    <span className="text-[11px] font-semibold text-[#737B91] block">Active Sprints</span>
                    <span className="text-2xl font-black text-[#5665F5]">
                      {inProgressProjects.length}
                    </span>
                    <span className="text-[10px] text-[#737B91] block mt-1">In-house studio execution</span>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
                    <span className="text-[11px] font-semibold text-[#737B91] block">Total Orders Placed</span>
                    <span className="text-2xl font-black text-[#172033]">
                      {clientProjects.length}
                    </span>
                    <span className="text-[10px] text-[#5665F5] font-bold block mt-1">Synced with Super Admin</span>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-[#E9EAF2] shadow-sm">
                    <span className="text-[11px] font-semibold text-[#737B91] block">Completed Jobs</span>
                    <span className="text-2xl font-black text-emerald-600">
                      {clientProjects.filter((p) => p.status === 'Completed').length}
                    </span>
                    <span className="text-[10px] text-emerald-600 font-bold block mt-1">Verified studio delivery</span>
                  </div>
                </div>

                {/* Milestone Approvals & Contract Progress */}
                <div className="bg-white rounded-3xl p-6 border border-[#E9EAF2] shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-base text-[#172033]">Active Contract Milestones</h3>
                      <p className="text-xs text-[#737B91]">Review submitted code deliverables and release funds</p>
                    </div>
                  </div>

                  {inProgressProjects.map(project => (
                    <div key={project.id} className="p-5 rounded-2xl bg-[#F6F5FF]/40 border border-[#E9EAF2] space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold bg-[#5665F5] text-white px-2 py-0.5 rounded-md">
                            {project.category}
                          </span>
                          <h4 className="font-bold text-sm text-[#172033] mt-1">{project.title}</h4>
                          <p className="text-xs text-[#737B91]">
                            {project.assignedTeamMemberName
                              ? `Assigned Specialist: ${project.assignedTeamMemberName}`
                              : 'Assigned to: In-House Core Team'}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-base font-extrabold text-[#172033]">
                            ₹{project.minBudget.toLocaleString('en-IN')} - ₹{project.maxBudget.toLocaleString('en-IN')}
                          </span>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-emerald-500 rounded-full"
                                style={{ width: `${project.progressPercent || 65}%` }}
                              />
                            </div>
                            <span className="text-[11px] font-bold text-[#172033]">{project.progressPercent || 65}%</span>
                          </div>
                        </div>
                      </div>

                      {project.milestones && (
                        <div className="space-y-2 pt-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#172033]">
                            Milestones Roadmap:
                          </span>
                          {project.milestones.map((m) => (
                            <div key={m.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 rounded-xl bg-white border border-[#E9EAF2] text-xs gap-3">
                              <div>
                                <span className="font-bold text-[#172033]">{m.title}</span>
                                <span className="text-[11px] text-[#737B91] block mt-0.5">{m.description}</span>
                                <span className="text-[11px] font-bold text-[#5665F5] mt-1 block">
                                  ₹{m.amount.toLocaleString('en-IN')} • Due {m.dueDate}
                                </span>
                              </div>

                              <div className="flex items-center gap-2">
                                <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full ${m.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : m.status === 'submitted' ? 'bg-blue-100 text-blue-800 animate-pulse' : 'bg-amber-100 text-amber-800'
                                  }`}>
                                  {m.status === 'submitted' ? 'Deliverable Submitted' : m.status}
                                </span>

                                {m.status === 'submitted' && (
                                  <button
                                    onClick={() => approveMilestone(project.id, m.id)}
                                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1"
                                  >
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Approve & Release Funds</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MY PLACED ORDERS & PROJECTS TAB */}
            {activeTab === 'projects' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg text-[#172033]">My Placed Orders &amp; Projects</h3>
                    <p className="text-xs text-[#737B91]">All your Hardware, Software &amp; Video Editing orders synced live with our Core Team</p>
                  </div>
                  <Link
                    href="/projects/new"
                    className="px-4 py-2 bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Place New Project Order</span>
                  </Link>
                </div>

                <div className="space-y-3.5">
                  {clientProjects.map((p) => (
                    <div key={p.id} className="p-5 rounded-2xl bg-[#F6F5FF]/50 border border-[#E9EAF2] hover:border-[#5665F5]/40 transition-all space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-bold text-[#5665F5] bg-white px-2 py-0.5 rounded border border-[#5665F5]/20">
                              ORDER #{p.id.toUpperCase()}
                            </span>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                              {p.category}
                            </span>
                            <span className="text-[10px] text-[#737B91]">• Deadline: {p.deadline}</span>
                          </div>
                          <h4 className="font-bold text-sm text-[#172033] mt-1.5">{p.title}</h4>
                          <p className="text-xs text-[#737B91] line-clamp-1 mt-0.5">{p.description}</p>
                        </div>

                        <div className="text-right shrink-0">
                          <span className="text-sm font-extrabold text-emerald-700 block">
                            ₹{p.minBudget.toLocaleString('en-IN')} - ₹{p.maxBudget.toLocaleString('en-IN')}
                          </span>
                          <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${p.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : p.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                            }`}>
                            {p.status}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#E9EAF2] text-xs">
                        <span className="text-[#737B91] text-[11px]">
                          Progress: <strong className="text-[#172033]">{p.progressPercent || 0}%</strong>
                        </span>
                        <div className="flex items-center gap-2">
                          {p.assignedTeamMemberName ? (
                            <span className="text-[10px] font-bold bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded border border-purple-200">
                              Assigned Specialist: {p.assignedTeamMemberName}
                            </span>
                          ) : (
                            <span className="text-[10px] font-semibold text-[#737B91]">Awaiting Team Assignment</span>
                          )}
                          <Link
                            href={`/projects/${p.id}`}
                            className="px-3 py-1 bg-white border border-[#E9EAF2] hover:bg-[#F6F5FF] text-xs font-semibold text-[#5665F5] rounded-lg"
                          >
                            View Order
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* QUOTES & INVOICES (₹ INR) */}
            {activeTab === 'payments' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-5">
                <div>
                  <h3 className="font-bold text-lg text-[#172033]">Scope Quotes &amp; Invoices (₹ INR)</h3>
                  <p className="text-xs text-[#737B91]">Transparent Indian Rupee billing with zero hidden platform markups</p>
                </div>

                <div className="space-y-3">
                  {transactions.slice(0, 6).map((tx) => (
                    <div key={tx.id} className="p-4 rounded-2xl bg-[#F6F5FF]/50 border border-[#E9EAF2] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-mono font-bold text-[#5665F5]">{tx.invoiceNumber}</span>
                        <h4 className="font-bold text-[#172033] mt-0.5">{tx.description}</h4>
                        <span className="text-[11px] text-[#737B91]">{tx.date} • {tx.recipientOrPayer}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-base font-extrabold text-emerald-700 block">
                          ₹{tx.amount.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                          {tx.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CLIENT REVIEWS TAB */}
            {activeTab === 'reviews' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-[#172033]">Studio Client Reviews</h3>
                    <p className="text-xs text-[#737B91]">Share genuine feedback about our team upon project delivery</p>
                  </div>
                  <button
                    onClick={() => setReviewModalOpen(true)}
                    className="px-4 py-2 bg-[#5665F5] text-white text-xs font-bold rounded-xl shadow-md cursor-pointer"
                  >
                    + Write Studio Review
                  </button>
                </div>

                {reviews.length === 0 ? (
                  <div className="p-8 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2] text-center text-xs text-[#737B91]">
                    No reviews posted yet. Be the first to review our team&apos;s work!
                  </div>
                ) : (
                  <div className="space-y-3">
                    {reviews.map((rev) => (
                      <div key={rev.id} className="p-5 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-[#172033]">
                            {rev.targetName} — <span className="text-[#5665F5]">{rev.projectTitle}</span>
                          </span>
                          <div className="flex items-center text-amber-500 text-xs font-bold">
                            <Star className="w-3.5 h-3.5 fill-amber-500 mr-1" /> {rev.rating}.0
                          </div>
                        </div>
                        <p className="text-xs text-[#737B91] italic">&ldquo;{rev.comment}&rdquo;</p>
                        <span className="text-[10px] text-[#737B91] block">{rev.date} • By {rev.authorName}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ACCOUNT SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-4">
                <h3 className="font-bold text-lg text-[#172033]">Client Account Profile</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                    <span className="text-[#737B91] block">Account Holder</span>
                    <strong className="text-sm text-[#172033]">{currentUser.name}</strong>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                    <span className="text-[#737B91] block">Email Address</span>
                    <strong className="text-sm text-[#172033]">{currentUser.email}</strong>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                    <span className="text-[#737B91] block">Organization</span>
                    <strong className="text-sm text-[#172033]">{currentUser.company || 'Studio Client'}</strong>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2]">
                    <span className="text-[#737B91] block">Preferred Currency</span>
                    <strong className="text-sm text-emerald-700">Indian Rupees (₹ INR)</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#E9EAF2] p-6">
            {reviewSubmitted ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
                <h4 className="font-bold text-base text-[#172033]">Review Submitted!</h4>
                <p className="text-xs text-[#737B91] mt-1">Thank you for rating your developer.</p>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E9EAF2]">
                  <h4 className="font-bold text-sm text-[#172033]">Review Software Developer</h4>
                  <button type="button" onClick={() => setReviewModalOpen(false)} className="text-gray-400">✕</button>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1">Developer Name</label>
                  <input
                    type="text"
                    value={reviewTargetName}
                    onChange={(e) => setReviewTargetName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1">Star Rating (1 - 5)</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setReviewRating(s)}
                        className={`p-2 rounded-xl border transition-all ${reviewRating >= s ? 'bg-amber-50 border-amber-400 text-amber-500' : 'bg-gray-50 border-gray-200 text-gray-300'
                          }`}
                      >
                        <Star className="w-5 h-5 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1">Feedback & Comments</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe code quality, communication, adherence to specs, and architectural decisions..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(false)}
                    className="px-4 py-2 border rounded-xl text-xs text-gray-600"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-[#5665F5] text-white text-xs font-bold rounded-xl shadow-md"
                  >
                    Submit Review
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
