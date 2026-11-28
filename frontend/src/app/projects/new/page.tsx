'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  PlusCircle,
  Briefcase,
  DollarSign,
  Calendar,
  Layers,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Upload,
  CheckCircle2,
  FileText,
  Lock,
  ShieldCheck,
  UserPlus
} from 'lucide-react';

export default function PostProjectPage() {
  const router = useRouter();
  const { categories, createProject, currentUser } = useApp();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Hardware Solutions');
  const [skillsString, setSkillsString] = useState('Hardware / IoT, Web Development, Full Stack, Video Editing');
  const [budgetType, setBudgetType] = useState<'fixed' | 'hourly'>('fixed');
  const [minBudget, setMinBudget] = useState(15000);
  const [maxBudget, setMaxBudget] = useState(50000);
  const [deadline, setDeadline] = useState('2026-12-31');
  const [experienceLevel, setExperienceLevel] = useState<'Entry' | 'Intermediate' | 'Expert'>('Expert');
  const [attachments, setAttachments] = useState<string[]>(['project_requirements_v1.pdf']);
  const [newFile, setNewFile] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const isUserLoggedIn =
    Boolean(currentUser?.id) &&
    currentUser.id !== 'guest-client' &&
    currentUser.role === 'client' &&
    !currentUser.isSuperAdmin &&
    !currentUser.teamMemberId;

  if (!isUserLoggedIn) {
    const isAdminSession =
      currentUser?.role === 'admin' ||
      Boolean(currentUser?.isSuperAdmin) ||
      Boolean(currentUser?.teamMemberId);

    return (
      <div className="bg-[#F6F5FF]/50 min-h-screen py-8 sm:py-16 px-4 flex flex-col items-center justify-center">
        <div className="max-w-md w-full space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] text-xs font-bold border border-[#E9EAF2] hover:border-[#5665F5]/40 shadow-xs transition-all group"
          >
            <ArrowLeft className="w-4 h-4 text-[#5665F5] group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Website</span>
          </Link>

          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-[#E9EAF2] shadow-xl text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-[#F6F5FF] text-[#5665F5] flex items-center justify-center mx-auto border border-[#5665F5]/20">
              <Lock className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5665F5] bg-[#F6F5FF] px-3 py-1 rounded-full border border-[#5665F5]/20">
                User Login Required
              </span>
              <h1 className="text-xl font-extrabold text-[#172033] mt-3">
                Place Project Order is Locked
              </h1>
              <p className="text-xs text-[#737B91] mt-1.5 leading-relaxed">
                {isAdminSession
                  ? 'You are currently signed in with an Admin account. Please sign in with a Client / User account to unlock and place a project order.'
                  : 'Please sign in with your User account (or create a free Client account) to unlock and submit your project idea.'}
              </p>
            </div>

            <div className="space-y-2.5">
              <Link
                href="/login"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#5665F5] to-[#7C66F5] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#5665F5]/25 hover:opacity-95 transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Sign In as User</span>
              </Link>
              <Link
                href="/signup"
                className="w-full py-2.5 rounded-2xl bg-[#F6F5FF] hover:bg-[#EDE9FE] text-[#5665F5] border border-[#5665F5]/20 text-xs font-bold flex items-center justify-center gap-2 transition-all"
              >
                <UserPlus className="w-4 h-4" />
                <span>Create Free User Account</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleAddAttachment = () => {
    if (newFile.trim()) {
      setAttachments(prev => [...prev, newFile.trim()]);
      setNewFile('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const skills = skillsString
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const newProject = createProject({
      title,
      description,
      category,
      requiredSkills: skills,
      budgetType,
      minBudget,
      maxBudget,
      deadline,
      experienceLevel,
      attachments,
      clientId: currentUser.id,
      clientName: currentUser.name,
      clientAvatar: currentUser.avatar,
      clientCompany: currentUser.company || 'Enterprise Labs',
      clientRating: currentUser.rating,
      clientSpent: currentUser.spent || 80000,
    });

    setIsSuccess(true);
    setTimeout(() => {
      router.push(`/projects/${newProject.id}`);
    }, 1500);
  };

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-6 sm:py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back to Website Button (Mobile & Desktop) */}
        <div className="mb-5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] text-xs font-bold border border-[#E9EAF2] hover:border-[#5665F5]/40 shadow-xs transition-all group"
          >
            <ArrowLeft className="w-4 h-4 text-[#5665F5] group-hover:-translate-x-0.5 transition-transform" />
            <span>Back to Website</span>
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Submit Your Project Idea</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] tracking-tight">
            Place Your Project Order
          </h1>
          <p className="text-xs sm:text-sm text-[#737B91] mt-1">
            Tell our in-house team what you want to build across Hardware Solutions, Software Solutions, or Video Editing. All quotes are shared in Indian Rupees (₹ INR).
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E9EAF2] shadow-sm">
          {isSuccess ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-[#172033]">Project Order Submitted Successfully!</h3>
              <p className="text-xs sm:text-sm text-[#737B91] mt-2 max-w-md mx-auto">
                Your idea has been sent directly to our core team &amp; Super Admin for review. Redirecting to your order details...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Project Title */}
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5 uppercase tracking-wider">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Scalable Multi-Tenant SaaS Platform with Next.js 15 and Stripe"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs sm:text-sm text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5 uppercase tracking-wider">
                  Software Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs sm:text-sm text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5 uppercase tracking-wider">
                  Detailed Project Description & Scope *
                </label>
                <textarea
                  required
                  rows={6}
                  placeholder="Describe your technical architecture, user flows, database needs, APIs to integrate, performance targets, and milestone expectations..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs sm:text-sm text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                />
              </div>

              {/* Required Skills */}
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5 uppercase tracking-wider">
                  Required Programming Languages & Skills (comma-separated) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Next.js, Python, PostgreSQL, Docker, AWS, Redis"
                  value={skillsString}
                  onChange={(e) => setSkillsString(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs sm:text-sm text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                />
              </div>

              {/* Budget Configuration */}
              <div className="p-5 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#172033] uppercase tracking-wider">
                    Budget & Escrow Terms
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setBudgetType('fixed')}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                        budgetType === 'fixed'
                          ? 'bg-[#5665F5] text-white shadow-sm'
                          : 'bg-white text-[#737B91]'
                      }`}
                    >
                      Fixed Price Escrow
                    </button>
                    <button
                      type="button"
                      onClick={() => setBudgetType('hourly')}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                        budgetType === 'hourly'
                          ? 'bg-[#5665F5] text-white shadow-sm'
                          : 'bg-white text-[#737B91]'
                      }`}
                    >
                      Hourly Rate
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#737B91] mb-1">
                      Minimum Budget (₹ INR {budgetType === 'hourly' ? '/hr' : ''})
                    </label>
                    <input
                      type="number"
                      required
                      min={budgetType === 'hourly' ? 500 : 1000}
                      value={minBudget}
                      onChange={(e) => setMinBudget(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9EAF2] text-xs font-bold text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#737B91] mb-1">
                      Maximum Budget (₹ INR {budgetType === 'hourly' ? '/hr' : ''})
                    </label>
                    <input
                      type="number"
                      required
                      min={minBudget}
                      value={maxBudget}
                      onChange={(e) => setMaxBudget(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9EAF2] text-xs font-bold text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#737B91] mb-1">
                      Target Completion Date
                    </label>
                    <input
                      type="date"
                      required
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E9EAF2] text-xs font-bold text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>
                </div>
              </div>

              {/* Project Attachments */}
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5 uppercase tracking-wider">
                  Project Attachments (Architecture specs, wireframes, PRD)
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Document or mockup name (e.g. system_architecture_v2.pdf)..."
                    value={newFile}
                    onChange={(e) => setNewFile(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#F6F5FF]/60 border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                  />
                  <button
                    type="button"
                    onClick={handleAddAttachment}
                    className="px-4 py-2.5 bg-white border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] text-xs font-bold rounded-xl transition-all"
                  >
                    Add File
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {attachments.map((file, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#F6F5FF] border border-[#E9EAF2] text-xs text-[#172033] font-medium"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#5665F5]" />
                      {file}
                      <button
                        type="button"
                        onClick={() => setAttachments(attachments.filter((_, i) => i !== idx))}
                        className="text-gray-400 hover:text-red-500 ml-1"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Submit Action */}
              <div className="pt-4 border-t border-[#E9EAF2] flex items-center justify-between">
                <span className="text-xs text-[#737B91]">
                  Posting as: <strong className="text-[#172033]">{currentUser.name}</strong> ({currentUser.role.toUpperCase()})
                </span>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 rounded-2xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold shadow-lg shadow-[#5665F5]/25 flex items-center gap-2 cursor-pointer transition-all"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>Submit Project Order</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
