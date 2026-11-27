'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  Search,
  Clock,
  DollarSign,
  Users,
  Bookmark,
  ArrowRight,
  Sparkles,
  Star,
  CheckCircle2,
  PlusCircle,
  Briefcase
} from 'lucide-react';

function ProjectsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialQuery = searchParams.get('q') || '';

  const {
    projects,
    categories,
    savedProjects,
    toggleSaveProject,
    applyForProject,
    currentUser
  } = useApp();

  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [budgetType, setBudgetType] = useState<'All' | 'fixed' | 'hourly'>('All');
  const [selectedExp, setSelectedExp] = useState('All');
  const [sortBy, setSortBy] = useState<'newest' | 'budget-desc' | 'proposals'>('newest');

  // Proposal modal
  const [selectedProject, setSelectedProject] = useState<any | null>(null);
  const [bidAmount, setBidAmount] = useState(5000);
  const [estimatedDays, setEstimatedDays] = useState(14);
  const [coverLetter, setCoverLetter] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const filteredProjects = useMemo(() => {
    return projects
      .filter((p) => {
        const matchesQuery =
          !searchTerm ||
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.requiredSkills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesType = budgetType === 'All' || p.budgetType === budgetType;
        const matchesExp = selectedExp === 'All' || p.experienceLevel === selectedExp;

        return matchesQuery && matchesCat && matchesType && matchesExp;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') return 0;
        if (sortBy === 'budget-desc') return b.maxBudget - a.maxBudget;
        if (sortBy === 'proposals') return a.proposalsCount - b.proposalsCount;
        return 0;
      });
  }, [projects, searchTerm, selectedCategory, budgetType, selectedExp, sortBy]);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;

    applyForProject(
      selectedProject.id,
      bidAmount,
      estimatedDays,
      coverLetter || 'I have proven expertise in this stack and can deliver the first milestone promptly.'
    );

    setSuccessMsg(true);
    setTimeout(() => {
      setSelectedProject(null);
      setSuccessMsg(false);
    }, 1800);
  };

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Project Marketplace</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] tracking-tight">
              Software Development Contracts
            </h1>
            <p className="text-xs sm:text-sm text-[#737B91] mt-1">
              Explore funded engineering opportunities with milestone escrow protection.
            </p>
          </div>

          <Link
            href="/projects/new"
            className="px-5 py-3 rounded-2xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-[#5665F5]/25 transition-all self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Post a New Project</span>
          </Link>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-3xl p-6 border border-[#E9EAF2] shadow-sm mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="w-4 h-4 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search projects by title, keywords, or tech stack..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
              />
            </div>

            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
              >
                <option value="All">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
              >
                <option value="newest">Sort: Recently Posted</option>
                <option value="budget-desc">Sort: Highest Budget</option>
                <option value="proposals">Sort: Lowest Competition</option>
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-[#E9EAF2] flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#737B91] font-semibold">Budget Type:</span>
              {(['All', 'fixed', 'hourly'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setBudgetType(type)}
                  className={`px-3 py-1 rounded-xl text-xs font-semibold capitalize transition-all ${
                    budgetType === type
                      ? 'bg-[#5665F5] text-white'
                      : 'bg-[#F6F5FF] text-[#737B91] hover:text-[#172033]'
                  }`}
                >
                  {type === 'All' ? 'All Types' : type}
                </button>
              ))}
            </div>

            <div className="text-[#737B91] font-semibold text-xs">
              Showing <strong className="text-[#5665F5]">{filteredProjects.length}</strong> active projects
            </div>
          </div>
        </div>

        {/* Project List */}
        <div className="space-y-6">
          {filteredProjects.map((project) => {
            const isSaved = savedProjects.includes(project.id);

            return (
              <div
                key={project.id}
                className="bg-white rounded-3xl border border-[#E9EAF2] hover:border-[#5665F5]/40 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  {/* Left Column */}
                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-[#F6F5FF] text-[#5665F5] font-bold text-xs border border-[#5665F5]/15">
                        {project.category}
                      </span>
                      <span className="text-xs text-[#737B91] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#5665F5]" />
                        {project.createdAt}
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

                  {/* Right Column */}
                  <div className="lg:w-64 flex flex-col justify-between items-start lg:items-end border-t lg:border-t-0 lg:border-l border-[#E9EAF2] pt-4 lg:pt-0 lg:pl-6 space-y-4">
                    <div>
                      <span className="text-[11px] text-[#737B91] uppercase tracking-wider block font-semibold lg:text-right">
                        {project.budgetType === 'fixed' ? 'Scope Estimate (₹ INR)' : 'Hourly Rate (₹ INR)'}
                      </span>
                      <div className="text-2xl font-black text-[#172033] lg:text-right">
                        ₹{project.minBudget.toLocaleString('en-IN')} - ₹{project.maxBudget.toLocaleString('en-IN')}
                        {project.budgetType === 'hourly' && <span className="text-xs font-normal text-[#737B91]">/hr</span>}
                      </div>
                      <span className="text-[11px] text-[#737B91] block lg:text-right mt-0.5">
                        Deadline: {project.deadline}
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
                        onClick={() => {
                          setSelectedProject(project);
                          setBidAmount(project.minBudget);
                          setCoverLetter('');
                        }}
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
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#E9EAF2] p-6">
            {successMsg ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-[#172033]">Proposal Sent!</h4>
                <p className="text-xs text-[#737B91] mt-1.5 max-w-xs mx-auto">
                  Your bid for &quot;{selectedProject.title}&quot; was recorded. View it under your Freelancer Dashboard.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E9EAF2]">
                  <div>
                    <h4 className="text-base font-bold text-[#172033]">Submit Proposal</h4>
                    <p className="text-xs text-[#737B91] truncate max-w-xs">{selectedProject.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-500"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">
                      Your Bid Amount ($)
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
                      Estimated Days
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
                    Cover Letter & Relevant Code Architecture
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Outline your approach to this project, vector database choices, API specs, and delivery schedule..."
                    value={coverLetter}
                    onChange={(e) => setCoverLetter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#737B91] hover:bg-[#F6F5FF]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold shadow-md shadow-[#5665F5]/25"
                  >
                    Submit Proposal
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

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-gray-500">Loading Software Projects...</div>}>
      <ProjectsContent />
    </Suspense>
  );
}
