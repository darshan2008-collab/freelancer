'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import {
  Clock,
  DollarSign,
  Users,
  Bookmark,
  ArrowLeft,
  CheckCircle2,
  Star,
  FileText,
  ShieldCheck,
  Send,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params?.id as string;

  const {
    projects,
    applications,
    currentUser,
    applyForProject,
    savedProjects,
    toggleSaveProject,
    acceptApplication
  } = useApp();

  const project = projects.find((p) => p.id === projectId) || projects[0];

  const projectApplications = applications.filter((a) => a.projectId === project?.id);
  const isSaved = savedProjects.includes(project?.id || '');

  const [bidAmount, setBidAmount] = useState(project?.minBudget || 4000);
  const [estimatedDays, setEstimatedDays] = useState(14);
  const [coverLetter, setCoverLetter] = useState('');
  const [hasApplied, setHasApplied] = useState(false);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-[#F6F5FF]">
        <div className="text-center">
          <h2 className="text-xl font-bold text-[#172033]">Project Not Found</h2>
          <Link href="/projects" className="mt-4 inline-block text-xs font-semibold text-[#5665F5]">
            ← Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    applyForProject(project.id, bidAmount, estimatedDays, coverLetter || 'I can implement this architecture reliably.');
    setHasApplied(true);
  };

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5665F5] hover:text-[#4351E8] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Projects</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title & Overview Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#F6F5FF] text-[#5665F5] font-bold text-xs border border-[#5665F5]/15">
                  {project.category}
                </span>
                <span className="text-xs text-[#737B91] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#5665F5]" />
                  Posted {project.createdAt}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {project.status}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight">
                {project.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 py-4 border-y border-[#E9EAF2] text-xs">
                <div>
                  <span className="text-[#737B91] block text-[11px]">Scope Estimate (₹ INR)</span>
                  <span className="text-lg font-black text-[#172033]">
                    ₹{project.minBudget.toLocaleString('en-IN')} - ₹{project.maxBudget.toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="text-[#737B91] block text-[11px]">Experience Target</span>
                  <span className="text-sm font-bold text-[#172033]">{project.experienceLevel} Level</span>
                </div>
                <div>
                  <span className="text-[#737B91] block text-[11px]">Expected Deadline</span>
                  <span className="text-sm font-bold text-[#172033]">{project.deadline}</span>
                </div>
                <div>
                  <span className="text-[#737B91] block text-[11px]">Proposals</span>
                  <span className="text-sm font-bold text-[#5665F5]">{project.proposalsCount} received</span>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#172033]">
                  Project Specifications & Deliverables
                </h3>
                <p className="text-xs sm:text-sm text-[#737B91] leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              {/* Required Skills */}
              <div className="pt-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#172033] mb-2.5">
                  Required Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.requiredSkills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1.5 rounded-xl bg-[#F6F5FF] text-[#5665F5] font-semibold text-xs border border-[#5665F5]/20"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Attachments */}
              {project.attachments && project.attachments.length > 0 && (
                <div className="pt-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#172033] mb-2.5">
                    Attached Technical Specs
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.attachments.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F6F5FF] border border-[#E9EAF2] text-xs font-semibold text-[#172033]"
                      >
                        <FileText className="w-4 h-4 text-[#5665F5]" />
                        <span>{file}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Milestones Roadmap (if present) */}
            {project.milestones && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-[#172033]">
                    Milestone Delivery Schedule
                  </h3>
                  <span className="text-xs font-semibold text-[#5665F5] bg-[#F6F5FF] px-2.5 py-1 rounded-full">
                    Escrow Protected
                  </span>
                </div>

                <div className="space-y-3">
                  {project.milestones.map((m, idx) => (
                    <div
                      key={m.id}
                      className="p-4 rounded-2xl border border-[#E9EAF2] bg-[#F6F5FF]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-[#5665F5] text-white text-[10px] font-bold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <h4 className="text-xs font-bold text-[#172033]">{m.title}</h4>
                        </div>
                        <p className="text-[11px] text-[#737B91] mt-1 pl-7">{m.description}</p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pl-7 sm:pl-0">
                        <span className="text-xs font-extrabold text-[#172033]">₹{m.amount.toLocaleString('en-IN')}</span>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          m.status === 'approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {m.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Proposals Received (visible if client or for demo) */}
            {projectApplications.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E9EAF2] shadow-sm">
                <h3 className="text-base font-bold text-[#172033] mb-4">
                  Candidate Proposals ({projectApplications.length})
                </h3>

                <div className="space-y-4">
                  {projectApplications.map((app) => (
                    <div
                      key={app.id}
                      className="p-4 rounded-2xl border border-[#E9EAF2] bg-[#F6F5FF]/30 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl overflow-hidden ring-1 ring-[#5665F5]/30">
                            <Image
                              src={app.freelancerAvatar}
                              alt={app.freelancerName}
                              width={40}
                              height={40}
                              className="w-full h-full object-cover"
                              unoptimized
                            />
                          </div>
                          <div>
                            <h4 className="font-bold text-xs text-[#172033]">{app.freelancerName}</h4>
                            <p className="text-[11px] text-[#737B91]">{app.freelancerTitle}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-extrabold text-[#172033]">₹{app.bidAmount.toLocaleString('en-IN')}</span>
                          <span className="text-[10px] text-[#737B91] block">in {app.estimatedDays} days</span>
                        </div>
                      </div>

                      <p className="text-xs text-[#737B91] italic bg-white p-3 rounded-xl border border-[#E9EAF2]">
                        &ldquo;{app.coverLetter}&rdquo;
                      </p>

                      <div className="flex items-center justify-between pt-1">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          app.status === 'accepted' ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-700'
                        }`}>
                          {app.status}
                        </span>

                        {app.status === 'pending' && currentUser.role === 'client' && (
                          <button
                            onClick={() => acceptApplication(app.id)}
                            className="px-4 py-1.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold transition-all shadow-sm"
                          >
                            Hire Candidate
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Client Info & Proposal Box */}
          <div className="space-y-6">
            {/* Client Card */}
            <div className="bg-white rounded-3xl p-6 border border-[#E9EAF2] shadow-sm space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#172033]">
                About the Client
              </h3>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl overflow-hidden ring-1 ring-gray-200">
                  <Image
                    src={project.clientAvatar}
                    alt={project.clientName}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-[#172033]">{project.clientName}</h4>
                  <p className="text-xs text-[#737B91]">{project.clientCompany || 'Tech Enterprise'}</p>
                  <div className="flex items-center gap-1 text-xs text-amber-500 font-bold mt-0.5">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    {project.clientRating}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E9EAF2] space-y-2 text-xs">
                <div className="flex items-center justify-between text-[#737B91]">
                  <span>Total Value (₹ INR)</span>
                  <strong className="text-[#172033]">₹{project.clientSpent.toLocaleString('en-IN')}</strong>
                </div>
                <div className="flex items-center justify-between text-[#737B91]">
                  <span>Payment Method</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#737B91]">
                  <span>Escrow Guarantee</span>
                  <span className="text-[#5665F5] font-bold">100% Protected</span>
                </div>
              </div>
            </div>

            {/* Proposal Form Box */}
            <div className="bg-white rounded-3xl p-6 border border-[#E9EAF2] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-[#172033]">
                  Submit Your Proposal
                </h3>
                <button
                  onClick={() => toggleSaveProject(project.id)}
                  className={`p-2 rounded-xl border transition-all ${
                    isSaved ? 'bg-[#5665F5] text-white border-[#5665F5]' : 'bg-[#F6F5FF] text-[#737B91]'
                  }`}
                  title="Bookmark"
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>
              </div>

              {hasApplied ? (
                <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-center text-xs text-emerald-800 font-semibold">
                  ✓ Your proposal was submitted! The client will review your submission.
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#172033] mb-1">
                      Your Bid Amount ($)
                    </label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={bidAmount}
                      onChange={(e) => setBidAmount(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs font-bold text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#172033] mb-1">
                      Estimated Days
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={90}
                      value={estimatedDays}
                      onChange={(e) => setEstimatedDays(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs font-bold text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#172033] mb-1">
                      Cover Letter & Experience
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Briefly state why you are the best fit for this tech stack..."
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-2xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-[#5665F5]/25 transition-all"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Apply for Project</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
