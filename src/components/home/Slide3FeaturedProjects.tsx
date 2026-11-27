'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import {
  Clock,
  DollarSign,
  Briefcase,
  Users,
  Bookmark,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Star,
  CheckCircle2
} from 'lucide-react';

export default function Slide3FeaturedProjects() {
  const {
    projects,
    savedProjects,
    toggleSaveProject,
    currentUser,
    applyForProject,
    openAuthModal
  } = useApp();

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [bidAmount, setBidAmount] = useState(6500);
  const [estimatedDays, setEstimatedDays] = useState(14);
  const [coverLetter, setCoverLetter] = useState('');
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  const featured = projects.slice(0, 3);

  const handleOpenApplyModal = (projId: string, defaultMin: number) => {
    setSelectedProjectId(projId);
    setBidAmount(defaultMin);
    setEstimatedDays(14);
    setCoverLetter('');
    setAppliedSuccess(false);
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProjectId) return;

    applyForProject(selectedProjectId, bidAmount, estimatedDays, coverLetter || 'I have extensive experience with this tech stack and can deliver the first milestone promptly.');
    setAppliedSuccess(true);
    setTimeout(() => {
      setSelectedProjectId(null);
      setAppliedSuccess(false);
    }, 1800);
  };

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Slide 3 • High-Ticket Engineering Projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172033] tracking-tight">
              Featured Software Development Opportunities
            </h2>
            <p className="text-sm sm:text-base text-[#737B91] mt-2 max-w-2xl">
              Verified clients with funded escrow budgets seeking elite engineers for mission-critical software products.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#5665F5] hover:text-[#4351E8] group"
          >
            <span>View All Active Contracts</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Projects Cards List */}
        <div className="space-y-6">
          {featured.map((project) => {
            const isSaved = savedProjects.includes(project.id);

            return (
              <div
                key={project.id}
                className="bg-white rounded-3xl border border-[#E9EAF2] hover:border-[#5665F5]/50 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Left Column: Project Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-[#F6F5FF] text-[#5665F5] font-bold text-xs border border-[#5665F5]/15">
                        {project.category}
                      </span>
                      <span className="text-xs text-[#737B91] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#5665F5]" />
                        Posted {project.createdAt}
                      </span>
                      <span className="text-xs text-[#737B91] flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#5665F5]" />
                        {project.proposalsCount} proposals
                      </span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {project.experienceLevel} Level
                      </span>
                    </div>

                    <Link href={`/projects/${project.id}`}>
                      <h3 className="text-xl font-bold text-[#172033] group-hover:text-[#5665F5] transition-colors">
                        {project.title}
                      </h3>
                    </Link>

                    <p className="text-xs sm:text-sm text-[#737B91] leading-relaxed line-clamp-2">
                      {project.description}
                    </p>

                    {/* Required Skills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.requiredSkills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-lg bg-[#F6F5FF] text-[#172033] text-xs font-medium border border-[#E9EAF2]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Client Info snippet */}
                    <div className="flex items-center gap-3 pt-2">
                      <div className="w-7 h-7 rounded-full overflow-hidden bg-gray-100 ring-1 ring-gray-200">
                        <Image
                          src={project.clientAvatar}
                          alt={project.clientName}
                          width={28}
                          height={28}
                          className="w-full h-full object-cover"
                          unoptimized
                        />
                      </div>
                      <span className="text-xs font-semibold text-[#172033]">
                        {project.clientName}
                      </span>
                      {project.clientCompany && (
                        <span className="text-xs text-[#737B91]">• {project.clientCompany}</span>
                      )}
                      <div className="flex items-center text-amber-500 text-xs font-semibold">
                        <Star className="w-3 h-3 fill-amber-500 mr-0.5" />
                        {project.clientRating}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Budget & Action */}
                  <div className="lg:w-64 flex flex-col justify-between items-start lg:items-end border-t lg:border-t-0 lg:border-l border-[#E9EAF2] pt-4 lg:pt-0 lg:pl-6 space-y-4">
                    <div>
                      <span className="text-[11px] text-[#737B91] uppercase tracking-wider block font-semibold lg:text-right">
                        {project.budgetType === 'fixed' ? 'Fixed Price Escrow' : 'Hourly Engagement'}
                      </span>
                      <div className="text-2xl font-black text-emerald-700 lg:text-right">
                        ₹{(project.minBudget * 80).toLocaleString()} - ₹{(project.maxBudget * 80).toLocaleString()}
                        {project.budgetType === 'hourly' && <span className="text-xs font-normal text-[#737B91]">/hr</span>}
                      </div>
                      <span className="text-[11px] text-[#737B91] block lg:text-right mt-0.5">
                        Est. Deadline: {project.deadline}
                      </span>
                    </div>

                    <div className="w-full flex items-center gap-2">
                      <button
                        onClick={() => toggleSaveProject(project.id)}
                        className={`p-2.5 rounded-xl border transition-colors ${
                          isSaved
                            ? 'bg-[#5665F5] text-white border-[#5665F5]'
                            : 'bg-white text-[#737B91] hover:text-[#5665F5] border-[#E9EAF2]'
                        }`}
                        title={isSaved ? 'Saved in bookmarks' : 'Save project'}
                      >
                        <Bookmark className="w-4 h-4 fill-current" />
                      </button>

                      <button
                        onClick={() => handleOpenApplyModal(project.id, project.minBudget)}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold text-center shadow-md shadow-[#5665F5]/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Quick Apply Modal */}
      {selectedProjectId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#E9EAF2] p-6">
            {appliedSuccess ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-[#172033]">Proposal Submitted!</h4>
                <p className="text-xs text-[#737B91] mt-1.5 max-w-xs mx-auto">
                  The client has received your proposal. You can track this application in your Freelancer Dashboard.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E9EAF2]">
                  <div>
                    <h4 className="text-base font-bold text-[#172033]">Submit Proposal</h4>
                    <p className="text-xs text-[#737B91]">Apply to this software development project</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(null)}
                    className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-500"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">
                      Your Bid Amount (₹ INR)
                    </label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={bidAmount}
                      onChange={(e) => setBidAmount(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">
                      Est. Timeline (Days)
                    </label>
                    <input
                      type="number"
                      required
                      min={1}
                      max={90}
                      value={estimatedDays}
                      onChange={(e) => setEstimatedDays(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1">
                    Cover Letter & Relevant Experience
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe how your architecture experience, tech stack skills, and past projects make you the ideal engineer for this role..."
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#737B91] hover:bg-[#F6F5FF]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold shadow-md shadow-[#5665F5]/25"
                  >
                    Send Proposal
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
