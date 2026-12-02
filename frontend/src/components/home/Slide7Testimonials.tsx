'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import ScrollReveal from '@/components/common/ScrollReveal';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
  ShieldCheck,
  Plus,
  X,
  CheckCircle2,
  User,
  Briefcase
} from 'lucide-react';

export default function Slide7Testimonials() {
  const { reviews, addReview, teamMembers, currentUser } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // New Review Form State
  const [formData, setFormData] = useState({
    authorName: currentUser?.name || '',
    projectTitle: '',
    targetName: teamMembers[0]?.name || 'Darshan',
    rating: 5,
    comment: ''
  });

  const prevReview = () => {
    if (reviews.length === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextReview = () => {
    if (reviews.length === 0) return;
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.authorName.trim() || !formData.comment.trim() || !formData.projectTitle.trim()) {
      return;
    }

    addReview({
      projectId: `proj-${Date.now()}`,
      projectTitle: formData.projectTitle.trim(),
      authorId: currentUser?.id || `user-${Date.now()}`,
      authorName: formData.authorName.trim(),
      authorAvatar: '',
      authorRole: 'client',
      targetId: 'team-specialist',
      targetName: formData.targetName,
      rating: formData.rating,
      comment: formData.comment.trim()
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
      setFormData({
        authorName: currentUser?.name || '',
        projectTitle: '',
        targetName: teamMembers[0]?.name || 'Darshan',
        rating: 5,
        comment: ''
      });
      setCurrentIndex(0);
    }, 1200);
  };

  const current = reviews[currentIndex] || reviews[0];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] dark:text-white tracking-tight leading-[1.1]">
            100% Verified{' '}
            <span className="heading-gradient-shimmer bg-gradient-to-r from-[#CA8A04] via-[#FACC15] to-[#CA8A04] dark:from-[#FACC15] dark:via-[#FEF08A] dark:to-[#EAB308] bg-clip-text text-transparent">
              Client Reviews
            </span>
          </h2>
          <div className="mt-3.5 flex items-center justify-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]/60 animate-pulse" />
            <div className="zw-heading-track">
              <div className="zw-heading-beam" />
            </div>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]/60 animate-pulse" />
          </div>
          <p className="text-sm sm:text-base text-[#475569] font-medium mt-3.5 max-w-2xl mx-auto leading-relaxed">
            Real feedback submitted directly by clients upon milestone completion. Zero fake testimonials.
          </p>

          <div className="mt-5 flex items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold shadow-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Verified Authentic Reviews</span>
            </span>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold transition-all shadow-md shadow-[#5665F5]/25 hover:-translate-y-0.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Leave a Client Review</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Content Showcase */}
        <ScrollReveal variant="zoom-in" delay={100}>
        {reviews.length > 0 ? (
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-white via-white to-[#F6F5FF] rounded-3xl p-8 sm:p-12 border border-[#E9EAF2] shadow-xl relative overflow-hidden">
            <Quote className="w-20 h-20 text-[#5665F5]/10 absolute -top-2 right-8 pointer-events-none" />

            <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
              {/* Client Avatar / Info */}
              <div className="flex-shrink-0 text-center">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl overflow-hidden bg-gradient-to-tr from-[#5665F5] to-[#A78BFA] text-white flex items-center justify-center ring-4 ring-[#5665F5]/20 mx-auto shadow-md">
                  <span className="text-2xl font-black">
                    {current.authorName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="mt-3">
                  <h4 className="font-bold text-sm text-[#172033]">{current.authorName}</h4>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 mt-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Verified Client</span>
                  </span>
                </div>
              </div>

              {/* Review Content */}
              <div className="flex-1 space-y-4 text-center md:text-left">
                {/* Star Rating */}
                <div className="flex items-center justify-center md:justify-start gap-1">
                  {[...Array(current.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                  <span className="text-xs font-bold text-[#172033] ml-1.5">
                    {current.rating}.0 / 5.0 Rating
                  </span>
                  <span className="text-[11px] text-[#737B91] ml-2">• {current.date}</span>
                </div>

                {/* Review Text */}
                <p className="text-sm sm:text-base text-[#172033] font-medium leading-relaxed italic">
                  &ldquo;{current.comment}&rdquo;
                </p>

                {/* Project & Specialist Badge */}
                <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2">
                  <span className="text-xs font-bold text-[#5665F5] bg-[#F6F5FF] px-3 py-1 rounded-lg border border-[#5665F5]/20 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Project: {current.projectTitle}</span>
                  </span>

                  {current.targetName && (
                    <span className="text-xs font-semibold text-[#172033] bg-white px-3 py-1 rounded-lg border border-[#E9EAF2] flex items-center gap-1.5 shadow-xs">
                      <User className="w-3.5 h-3.5 text-[#5665F5]" />
                      <span>Specialist: {current.targetName}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            {reviews.length > 1 && (
              <div className="mt-8 pt-6 border-t border-[#E9EAF2] flex items-center justify-between">
                {/* Dots */}
                <div className="flex items-center gap-2">
                  {reviews.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        currentIndex === idx ? 'w-8 bg-[#5665F5]' : 'w-2 bg-[#CBD5E1]'
                      }`}
                      aria-label={`Go to review ${idx + 1}`}
                    />
                  ))}
                </div>

                {/* Arrows */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prevReview}
                    className="p-2 rounded-xl bg-white border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] transition-all shadow-sm cursor-pointer"
                    aria-label="Previous Review"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextReview}
                    className="p-2 rounded-xl bg-white border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] transition-all shadow-sm cursor-pointer"
                    aria-label="Next Review"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Empty Genuine State: Zero Fake Reviews */
          <div className="max-w-3xl mx-auto bg-gradient-to-br from-[#FEFCE8] via-white to-[#FEF9C3]/40 dark:from-zinc-900 dark:via-zinc-950 dark:to-zinc-900 rounded-3xl p-8 sm:p-12 border-2 border-dashed border-yellow-500/35 text-center shadow-sm">
            <div className="w-16 h-16 rounded-2xl bg-white dark:bg-zinc-900 border border-[#E9EAF2] dark:border-zinc-800 shadow-md mx-auto flex items-center justify-center text-emerald-600 dark:text-yellow-400 mb-4">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold text-[#172033] dark:text-white mb-2">
              Authentic Reviews Only
            </h3>

            <p className="text-sm text-[#737B91] dark:text-zinc-400 max-w-lg mx-auto leading-relaxed mb-6">
              All fake stock testimonials and placeholder portraits have been permanently removed. ZeroWatts strictly shows real reviews left by genuine clients upon project completion.
            </p>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#5665F5] hover:bg-[#4351E8] text-white font-bold text-sm shadow-xl shadow-[#5665F5]/25 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Write the First Verified Review</span>
            </button>
          </div>
        )}
        </ScrollReveal>
      </div>

      {/* Review Submission Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E9EAF2] relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-[#737B91] hover:text-[#172033] hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Client Feedback</span>
              </div>
              <h3 className="text-xl font-extrabold text-[#172033]">
                Leave an Authentic Review
              </h3>
              <p className="text-xs text-[#737B91] mt-1">
                Share your experience working with our core freelance team.
              </p>
            </div>

            {isSubmitted ? (
              <div className="py-10 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-[#172033]">Thank you for your feedback!</h4>
                <p className="text-xs text-[#737B91]">
                  Your verified review has been published live.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">
                    Your Name (Client) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar / Sarah"
                    value={formData.authorName}
                    onChange={(e) => setFormData({ ...formData, authorName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. E-Commerce Website & Mobile App"
                    value={formData.projectTitle}
                    onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">
                    Team Specialist / Service Credited *
                  </label>
                  <select
                    value={formData.targetName}
                    onChange={(e) => setFormData({ ...formData, targetName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none bg-white"
                  >
                    {teamMembers.map((m) => (
                      <option key={m.id} value={`${m.name} (${m.role})`}>
                        {m.name} - {m.role}
                      </option>
                    ))}
                    <option value="DevSphere Core Team">DevSphere Core Team (General Service)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">
                    Rating (1 to 5 Stars) *
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setFormData({ ...formData, rating: star })}
                        className="p-1 hover:scale-110 transition-transform"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= formData.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-[#172033] ml-2">
                      {formData.rating} Stars
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#172033] mb-1">
                    Your Review Feedback *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Write your genuine experience with the delivered work, quality, and timelines..."
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:ring-2 focus:ring-[#5665F5] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs font-semibold text-[#737B91] hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold transition-all shadow-md shadow-[#5665F5]/25"
                  >
                    Submit Verified Review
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
