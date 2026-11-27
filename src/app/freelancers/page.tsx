'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  Search,
  Star,
  ShieldCheck,
  Bookmark,
  MapPin,
  CheckCircle2,
  SlidersHorizontal,
  Code2,
  DollarSign,
  ArrowRight,
  Sparkles,
  MessageSquare
} from 'lucide-react';

function FreelancersContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSkill = searchParams.get('skill') || '';
  const initialQuery = searchParams.get('q') || '';
  const initialId = searchParams.get('id') || '';

  const { users, categories, savedFreelancers, toggleSaveFreelancer } = useApp();

  const [searchTerm, setSearchTerm] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSkill, setSelectedSkill] = useState(initialSkill);
  const [selectedExp, setSelectedExp] = useState('All');
  const [maxRate, setMaxRate] = useState(150);
  const [minRating, setMinRating] = useState(4.5);
  const [sortBy, setSortBy] = useState<'rating' | 'rate-asc' | 'rate-desc' | 'projects'>('rating');
  const [activeProfileId, setActiveProfileId] = useState<string | null>(initialId || null);

  const freelancers = useMemo(() => {
    return users.filter((u) => u.role === 'freelancer');
  }, [users]);

  // Unique skills across freelancers
  const allSkills = useMemo(() => {
    const set = new Set<string>();
    freelancers.forEach((f) => f.skills.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [freelancers]);

  // Filter & sort logic
  const filtered = useMemo(() => {
    return freelancers
      .filter((f) => {
        const matchesQuery =
          !searchTerm ||
          f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          f.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          f.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
          f.skills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesSkill = !selectedSkill || f.skills.some(s => s.toLowerCase() === selectedSkill.toLowerCase());

        const matchesCategory =
          selectedCategory === 'All' ||
          f.skills.some((s) => s.toLowerCase().includes(selectedCategory.toLowerCase())) ||
          f.title.toLowerCase().includes(selectedCategory.toLowerCase());

        const matchesExp = selectedExp === 'All' || f.experienceLevel === selectedExp;
        const matchesRate = !f.hourlyRate || f.hourlyRate <= maxRate;
        const matchesRating = f.rating >= minRating;

        return matchesQuery && matchesSkill && matchesCategory && matchesExp && matchesRate && matchesRating;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'rate-asc') return (a.hourlyRate || 0) - (b.hourlyRate || 0);
        if (sortBy === 'rate-desc') return (b.hourlyRate || 0) - (a.hourlyRate || 0);
        if (sortBy === 'projects') return b.completedProjects - a.completedProjects;
        return 0;
      });
  }, [freelancers, searchTerm, selectedSkill, selectedCategory, selectedExp, maxRate, minRating, sortBy]);

  const activeFreelancer = freelancers.find((f) => f.id === activeProfileId);

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Developer Marketplace</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] tracking-tight">
            Explore Elite Software Developers
          </h1>
          <p className="text-xs sm:text-sm text-[#737B91] mt-1">
            Discover top-tier software architects, full stack engineers, and AI scientists ready for your next sprint.
          </p>
        </div>

        {/* Filter bar */}
        <div className="bg-white rounded-3xl p-6 border border-[#E9EAF2] shadow-sm mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="w-4 h-4 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name, title, bio, or programming language..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
              />
            </div>

            {/* Category */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
              >
                <option value="All">All Specializations</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
              >
                <option value="rating">Sort: Top Rated</option>
                <option value="projects">Sort: Most Experienced</option>
                <option value="rate-asc">Sort: Lowest Hourly Rate</option>
                <option value="rate-desc">Sort: Highest Hourly Rate</option>
              </select>
            </div>
          </div>

          {/* Quick Skill Tags */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-[#172033]">Filter by Skill:</span>
            <button
              onClick={() => setSelectedSkill('')}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-medium transition-all ${
                !selectedSkill
                  ? 'bg-[#5665F5] text-white shadow-sm'
                  : 'bg-[#F6F5FF] text-[#172033] hover:bg-[#E9EAF2]'
              }`}
            >
              All Skills
            </button>
            {allSkills.slice(0, 10).map((skill) => (
              <button
                key={skill}
                onClick={() => setSelectedSkill(skill === selectedSkill ? '' : skill)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-medium transition-all ${
                  selectedSkill === skill
                    ? 'bg-[#5665F5] text-white shadow-sm'
                    : 'bg-[#F6F5FF] text-[#172033] hover:bg-[#E9EAF2]'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>

          {/* Secondary Filters */}
          <div className="pt-3 border-t border-[#E9EAF2] flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-4">
              <span className="text-[#737B91] font-medium">
                Max Rate: <strong className="text-[#172033]">${maxRate}/hr</strong>
              </span>
              <input
                type="range"
                min={40}
                max={200}
                step={5}
                value={maxRate}
                onChange={(e) => setMaxRate(Number(e.target.value))}
                className="w-32 accent-[#5665F5]"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[#737B91] font-medium">Experience Level:</span>
              {['All', 'Intermediate', 'Expert', 'Lead Architect'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedExp(lvl)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                    selectedExp === lvl
                      ? 'bg-[#172033] text-white'
                      : 'bg-[#F6F5FF] text-[#737B91] hover:text-[#172033]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="text-[#737B91] font-semibold text-xs">
              Showing <strong className="text-[#5665F5]">{filtered.length}</strong> verified engineers
            </div>
          </div>
        </div>

        {/* Freelancers Cards */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-[#E9EAF2]">
            <Code2 className="w-12 h-12 text-[#A78BFA] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#172033]">No developers match your filters</h3>
            <p className="text-xs text-[#737B91] mt-1 max-w-sm mx-auto">
              Try adjusting your hourly rate, changing skills, or resetting filters to see more results.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedSkill('');
                setSelectedExp('All');
                setMaxRate(150);
              }}
              className="mt-4 px-4 py-2 bg-[#5665F5] text-white rounded-xl text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((freelancer) => {
              const isSaved = savedFreelancers.includes(freelancer.id);

              return (
                <div
                  key={freelancer.id}
                  className="bg-white rounded-3xl border border-[#E9EAF2] hover:border-[#5665F5]/40 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    {/* Top bar */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {freelancer.availability}
                      </span>

                      <button
                        onClick={() => toggleSaveFreelancer(freelancer.id)}
                        className={`p-1.5 rounded-xl border transition-colors ${
                          isSaved
                            ? 'bg-[#5665F5] text-white border-[#5665F5]'
                            : 'bg-white text-[#737B91] hover:text-[#5665F5] border-[#E9EAF2]'
                        }`}
                        title={isSaved ? 'Saved in favorites' : 'Save freelancer'}
                      >
                        <Bookmark className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>

                    {/* Profile */}
                    <div className="flex items-center gap-3.5 mb-3.5">
                      <div className="relative w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-[#5665F5]/20 flex-shrink-0">
                        <Image
                          src={freelancer.avatar}
                          alt={freelancer.name}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          unoptimized
                        />
                        {freelancer.verified && (
                          <span className="absolute bottom-1 right-1 w-4 h-4 bg-[#5665F5] rounded-full flex items-center justify-center text-white ring-1 ring-white">
                            <CheckCircle2 className="w-3 h-3" />
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-bold text-sm text-[#172033] flex items-center gap-1 group-hover:text-[#5665F5] transition-colors">
                          {freelancer.name}
                        </h3>
                        <p className="text-xs text-[#737B91] line-clamp-1">
                          {freelancer.title}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5 text-[11px] text-[#737B91]">
                          <MapPin className="w-3 h-3 text-[#5665F5]" />
                          <span className="truncate">{freelancer.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* Rating & Stats */}
                    <div className="flex items-center justify-between py-2 px-3 bg-[#F6F5FF] rounded-2xl text-xs mb-3.5">
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span className="font-bold text-[#172033]">{freelancer.rating}</span>
                        <span className="text-[#737B91]">({freelancer.reviewsCount})</span>
                      </div>
                      <div className="text-[11px] font-semibold text-[#172033]">
                        <span className="text-[#5665F5] font-bold">{freelancer.completedProjects}</span> projects done
                      </div>
                    </div>

                    <p className="text-xs text-[#737B91] line-clamp-2 leading-relaxed mb-4">
                      {freelancer.bio}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {freelancer.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-lg bg-white border border-[#E9EAF2] text-[11px] font-medium text-[#172033]"
                        >
                          {skill}
                        </span>
                      ))}
                      {freelancer.skills.length > 4 && (
                        <span className="px-1.5 py-0.5 rounded-lg bg-[#F6F5FF] text-[10px] font-semibold text-[#5665F5]">
                          +{freelancer.skills.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-[#E9EAF2] flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] text-[#737B91] uppercase tracking-wider block">Rate</span>
                      <span className="text-base font-extrabold text-[#172033]">
                        ${freelancer.hourlyRate}
                      </span>
                      <span className="text-[10px] text-[#737B91]">/hr</span>
                    </div>

                    <button
                      onClick={() => setActiveProfileId(freelancer.id)}
                      className="px-4 py-2 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-semibold shadow-sm shadow-[#5665F5]/25 transition-all flex items-center gap-1"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Profile Detail Modal */}
      {activeFreelancer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#E9EAF2] overflow-hidden p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveProfileId(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700"
            >
              ✕
            </button>

            <div className="flex items-start gap-4 mb-6">
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden ring-4 ring-[#5665F5]/20 flex-shrink-0">
                <Image
                  src={activeFreelancer.avatar}
                  alt={activeFreelancer.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-[#172033]">{activeFreelancer.name}</h3>
                  <ShieldCheck className="w-5 h-5 text-[#5665F5]" />
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#DFF7FF] text-[#5665F5]">
                    {activeFreelancer.experienceLevel}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-[#737B91] mt-0.5">
                  {activeFreelancer.title}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-[#737B91]">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#5665F5]" />
                    {activeFreelancer.location}
                  </span>
                  <span className="flex items-center gap-1 font-bold text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    {activeFreelancer.rating} ({activeFreelancer.reviewsCount} reviews)
                  </span>
                  <span className="text-emerald-600 font-semibold">
                    ${activeFreelancer.hourlyRate}/hr
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#172033] mb-1.5">
                  About & Background
                </h4>
                <p className="text-xs sm:text-sm text-[#737B91] leading-relaxed">
                  {activeFreelancer.bio}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#172033] mb-2">
                  Technical Skills & Frameworks
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeFreelancer.skills.map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-xl bg-[#F6F5FF] text-[#5665F5] font-semibold text-xs border border-[#5665F5]/20"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2] flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#737B91] block">Platform Track Record</span>
                  <span className="text-sm font-bold text-[#172033]">
                    {activeFreelancer.completedProjects} Completed Projects • ${(activeFreelancer.earnings || 50000).toLocaleString()} Delivered
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                  100% Job Success
                </span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E9EAF2] flex items-center justify-end gap-3">
              <button
                onClick={() => setActiveProfileId(null)}
                className="px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#737B91] hover:bg-gray-50"
              >
                Close
              </button>
              <Link
                href="/dashboard/messages"
                className="px-6 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center gap-2 shadow-md shadow-[#5665F5]/25"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Message & Hire</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function FreelancersPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-gray-500">Loading Developers Directory...</div>}>
      <FreelancersContent />
    </Suspense>
  );
}
