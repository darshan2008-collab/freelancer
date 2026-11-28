'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import ScrollReveal from '@/components/common/ScrollReveal';
import {
  Sparkles,
  ExternalLink,
  Code2,
  Globe,
  Briefcase,
  Layers,
  ArrowRight,
  User,
  Camera,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Layers3,
  Flame
} from 'lucide-react';

export default function Slide1DiscoverTalent() {
  const { teamMembers } = useApp();
  const [viewMode, setViewMode] = useState<'coverflow' | 'flow' | 'grid'>('coverflow');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 640);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalMembers = teamMembers.length || 7;

  // Auto-play timer for Coverflow
  useEffect(() => {
    if (!isAutoPlay || viewMode !== 'coverflow') return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalMembers);
    }, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlay, viewMode, totalMembers]);

  const prevCard = () => {
    setActiveIndex((prev) => (prev === 0 ? totalMembers - 1 : prev - 1));
  };

  const nextCard = () => {
    setActiveIndex((prev) => (prev + 1) % totalMembers);
  };

  const selectedMember = teamMembers[activeIndex] || teamMembers[0];

  const getRoleDetails = (role: string) => {
    const r = role.toLowerCase();
    if (r.includes('security')) {
      return {
        summary: 'Conducts deep vulnerability assessments, OWASP Top 10 audits, API/auth hardening, and continuous threat monitoring before production launch.',
        highlights: ['Penetration Testing & Audits', 'OWASP Top 10 Compliance', 'Zero-Trust Auth & Data Safety'],
      };
    }
    if (r.includes('video') || r.includes('motion')) {
      return {
        summary: 'Produces cinema-grade 4K edits, commercial launch trailers, dynamic social reels, color grading, and crisp motion graphics.',
        highlights: ['4K Editing & Color Grading', 'Motion Graphics & VFX', 'Broadcast-Ready Sound Design'],
      };
    }
    if (r.includes('ui/ux') || r.includes('design')) {
      return {
        summary: 'Transforms product ideas into pixel-perfect Figma design systems, responsive React interfaces, and smooth interactive user journeys.',
        highlights: ['Figma-to-Code Precision', 'Responsive Mobile-First UI', 'Interactive Design Systems'],
      };
    }
    if (r.includes('backend')) {
      return {
        summary: 'Architects high-throughput REST/GraphQL APIs, resilient PostgreSQL databases, and scalable cloud microservices.',
        highlights: ['Scalable API Architecture', 'Database Modeling & Tuning', 'Cloud & Server Deployment'],
      };
    }
    return {
      summary: 'Engineers end-to-end full-stack web & software solutions from clean UI architecture to secure backend APIs and live deployment.',
      highlights: ['End-to-End System Build', 'Clean, Maintainable Code', 'Sprint-Based Milestone Delivery'],
    };
  };

  const selectedRoleInfo = selectedMember ? getRoleDetails(selectedMember.role) : null;

  return (
    <section className="py-12 sm:py-20 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 relative z-20">
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] tracking-tight leading-[1.1]">
              Our Core{' '}
              <span className="bg-gradient-to-r from-[#5665F5] via-[#7C66F5] to-[#06B6D4] bg-clip-text text-transparent">
                Team Members
              </span>
            </h2>
            <div className="mt-3 flex items-center gap-2">
              <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#5665F5] to-[#8B5CF6]" />
              <span className="h-1 w-4 rounded-full bg-[#06B6D4]/60" />
              <span className="h-1 w-1.5 rounded-full bg-[#5665F5]/40" />
            </div>
            <p className="text-sm sm:text-base text-[#475569] font-medium mt-3.5 max-w-2xl leading-relaxed">
              Meet our dedicated in-house engineers, designers, security analysts, and video editors. All projects are directly assigned and managed by our Super Admin.
            </p>
          </div>

          {/* Animation View Mode Switcher */}
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 rounded-xl bg-[#F6F5FF] text-[#5665F5] font-bold text-xs border border-[#5665F5]/20 hidden lg:inline-block">
              {teamMembers.length} Specialists
            </span>

            <div className="inline-flex p-1 rounded-2xl bg-white border border-[#E9EAF2] shadow-sm w-full sm:w-auto justify-center">
              <button
                onClick={() => setViewMode('coverflow')}
                className={`flex-1 sm:flex-initial justify-center px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'coverflow'
                    ? 'bg-[#5665F5] text-white shadow-sm shadow-[#5665F5]/30'
                    : 'text-[#737B91] hover:text-[#172033]'
                }`}
                title="3D Coverflow Perspective Deck"
              >
                <Layers3 className="w-3.5 h-3.5" />
                <span>3D Deck</span>
              </button>

              <button
                onClick={() => setViewMode('flow')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'flow'
                    ? 'bg-[#5665F5] text-white shadow-sm shadow-[#5665F5]/30'
                    : 'text-[#737B91] hover:text-[#172033]'
                }`}
                title="Continuous Flowing Track"
              >
                <Flame className="w-3.5 h-3.5" />
                <span>Flowing Track</span>
              </button>

              <button
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#5665F5] text-white shadow-sm shadow-[#5665F5]/30'
                    : 'text-[#737B91] hover:text-[#172033]'
                }`}
                title="Classic Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid View</span>
              </button>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* MODE 1: 3D COVERFLOW PERSPECTIVE DECK (Hero Featured View) */}
        {viewMode === 'coverflow' && (
          <ScrollReveal variant="zoom-in" delay={100} className="mb-14">
            {/* 3D Stage */}
            <div
              className="relative w-full h-[480px] sm:h-[580px] flex items-center justify-center coverflow-stage overflow-hidden py-4"
              onMouseEnter={() => setIsAutoPlay(false)}
              onMouseLeave={() => setIsAutoPlay(true)}
            >
              {teamMembers.map((member, idx) => {
                let diff = idx - activeIndex;
                if (diff > totalMembers / 2) diff -= totalMembers;
                if (diff < -totalMembers / 2) diff += totalMembers;

                const isCenter = diff === 0;
                const isAbsVisible = Math.abs(diff) <= 2;

                // 3D positioning calculations
                let translateX = 0;
                let translateZ = 0;
                let rotateY = 0;
                let scale = 1;
                let zIndex = 10;
                let opacity = 1;

                if (isCenter) {
                  translateX = 0;
                  translateZ = isMobile ? 40 : 60;
                  rotateY = 0;
                  scale = isMobile ? 1 : 1.04;
                  zIndex = 30;
                  opacity = 1;
                } else if (diff === 1) {
                  translateX = isMobile ? 115 : 240;
                  translateZ = isMobile ? -60 : -40;
                  rotateY = isMobile ? -18 : -22;
                  scale = isMobile ? 0.84 : 0.89;
                  zIndex = 20;
                  opacity = isMobile ? 0.65 : 0.88;
                } else if (diff === -1) {
                  translateX = isMobile ? -115 : -240;
                  translateZ = isMobile ? -60 : -40;
                  rotateY = isMobile ? 18 : 22;
                  scale = isMobile ? 0.84 : 0.89;
                  zIndex = 20;
                  opacity = isMobile ? 0.65 : 0.88;
                } else if (diff === 2) {
                  translateX = isMobile ? 210 : 420;
                  translateZ = -120;
                  rotateY = -36;
                  scale = 0.77;
                  zIndex = 10;
                  opacity = isMobile ? 0 : 0.55;
                } else if (diff === -2) {
                  translateX = isMobile ? -210 : -420;
                  translateZ = -120;
                  rotateY = 36;
                  scale = 0.77;
                  zIndex = 10;
                  opacity = isMobile ? 0 : 0.55;
                } else {
                  translateX = diff > 0 ? 540 : -540;
                  translateZ = -200;
                  rotateY = diff > 0 ? -45 : 45;
                  scale = 0.6;
                  zIndex = 5;
                  opacity = 0;
                }

                return (
                  <div
                    key={member.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`absolute w-[235px] sm:w-[295px] h-[425px] sm:h-[525px] rounded-3xl p-2.5 sm:p-3.5 bg-white border cursor-pointer select-none will-change-[transform,opacity] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col justify-between overflow-hidden ${
                      isCenter
                        ? 'border-slate-200 shadow-[0_24px_50px_-12px_rgba(15,23,42,0.18)]'
                        : 'border-[#E9EAF2] shadow-lg'
                    }`}
                    style={{
                      transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      backfaceVisibility: 'hidden',
                      contain: 'layout style paint',
                      zIndex,
                      opacity: isAbsVisible ? opacity : 0,
                      pointerEvents: isAbsVisible ? 'auto' : 'none',
                    }}
                  >
                    <div>
                      {/* High-End Portrait Photo Frame */}
                      <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F6F5FF] via-slate-50 to-[#E9EAF2] ring-1 ring-inset ring-black/5 mb-3 flex items-center justify-center shadow-md group">
                        {member.avatar ? (
                          <>
                            <img
                              src={member.avatar}
                              alt={member.name}
                              style={{
                                transform: `scale(${member.avatarScale ?? 1})`,
                                transformOrigin: 'center center',
                              }}
                              className="w-full h-full object-cover object-center transition-transform duration-700"
                            />
                            {/* Cinematic Bottom Scrim + Floating Studio Glass Pill */}
                            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0f172a]/70 via-[#0f172a]/20 to-transparent pointer-events-none" />
                            <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
                              <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm">
                                Core Studio
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center">
                            <div className="w-16 h-16 rounded-2xl bg-white border border-[#E9EAF2] shadow-xs flex items-center justify-center text-[#5665F5] mb-2">
                              <User className="w-8 h-8 text-[#5665F5]/70" />
                            </div>
                            <span className="text-xs font-bold text-[#172033] truncate max-w-[170px]">
                              {member.name}
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="px-1">
                        <div className="flex items-center justify-between gap-1.5">
                          <h4 className="font-black text-base text-[#0f172a] leading-tight truncate">
                            {member.name}
                          </h4>
                          <Sparkles className="w-3.5 h-3.5 text-[#5665F5] shrink-0" />
                        </div>
                        <p className="text-xs font-extrabold bg-gradient-to-r from-[#5665F5] to-[#7C3AED] bg-clip-text text-transparent truncate mt-0.5">
                          {member.role}
                        </p>

                        <div className="flex flex-wrap gap-1 mt-2">
                          {member.skills.slice(0, 2).map((s) => (
                            <span
                              key={s}
                              className="px-2 py-0.5 rounded-lg bg-white border border-[#5665F5]/15 text-[10px] font-bold text-[#172033] shadow-2xs truncate max-w-[120px]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Status */}
                    <div className="pt-2.5 px-1 border-t border-[#E9EAF2]/80 flex items-center justify-between gap-2 text-xs">
                      <span className="text-[#475569] font-bold flex items-center gap-1.5 text-[11px] whitespace-nowrap">
                        <span className="w-5 h-5 rounded-lg bg-[#F6F5FF] border border-[#5665F5]/15 flex items-center justify-center">
                          <Briefcase className="w-3 h-3 text-[#5665F5]" />
                        </span>
                        {member.assignedProjectsCount || 0} Projects
                      </span>

                      <span
                        className={`font-bold px-3 py-1 rounded-full text-[10px] whitespace-nowrap transition-all ${
                          isCenter
                            ? 'bg-gradient-to-r from-[#5665F5] to-[#7C66F5] text-white shadow-md shadow-[#5665F5]/30'
                            : 'bg-[#F6F5FF] text-[#5665F5] border border-[#5665F5]/15'
                        }`}
                      >
                        {isCenter ? 'Focus' : 'Click to View'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Deck Navigation Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 max-w-3xl mx-auto px-4">
              {/* Prev / Next */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prevCard}
                  className="p-2.5 rounded-2xl bg-white border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] shadow-sm hover:shadow-md transition-all cursor-pointer"
                  title="Previous Specialist"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  onClick={nextCard}
                  className="p-2.5 rounded-2xl bg-white border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] shadow-sm hover:shadow-md transition-all cursor-pointer"
                  title="Next Specialist"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Member Dots */}
              <div className="flex items-center gap-1.5">
                {teamMembers.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeIndex === i
                        ? 'w-7 bg-[#5665F5]'
                        : 'w-2 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                    }`}
                    aria-label={`Jump to team member ${i + 1}`}
                  />
                ))}
              </div>

              {/* Member Pill Selector */}
              <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1">
                {teamMembers.map((m, i) => (
                  <button
                    key={m.id}
                    onClick={() => setActiveIndex(i)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all cursor-pointer shrink-0 ${
                      activeIndex === i
                        ? 'bg-[#5665F5] text-white shadow-xs'
                        : 'bg-white hover:bg-[#F6F5FF] text-[#737B91] border border-[#E9EAF2]'
                    }`}
                  >
                    {m.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Specialist Spotlight Banner */}
            {selectedMember && (
              <div className="mt-8 bg-white rounded-3xl border-2 border-[#5665F5]/25 p-6 sm:p-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#5665F5]/10 via-[#A78BFA]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row gap-7 items-center md:items-start">
                  {/* Large Photo area */}
                  <div className="w-full md:w-64 lg:w-72 aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F6F5FF] via-slate-50 to-[#E9EAF2] border border-[#E9EAF2] flex-shrink-0 flex items-center justify-center shadow-md relative">
                    {selectedMember.avatar ? (
                      <img
                        src={selectedMember.avatar}
                        alt={selectedMember.name}
                        style={{
                          transform: `scale(${selectedMember.avatarScale ?? 1})`,
                          transformOrigin: 'center center',
                        }}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center p-3">
                        <User className="w-12 h-12 text-[#5665F5]/70 mb-1" />
                        <span className="text-xs font-bold text-[#172033]">
                          {selectedMember.name}
                        </span>
                        <span className="text-[10px] text-[#737B91] mt-1 flex items-center gap-1">
                          <Camera className="w-3 h-3 text-[#5665F5]" />
                          <span>Upload via Admin</span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Member Details */}
                  <div className="flex-1 text-center md:text-left space-y-3">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5665F5] uppercase tracking-wider mb-1">
                          <span>Featured Specialist Profile</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033]">
                          {selectedMember.name}
                        </h3>
                        <p className="text-sm font-bold text-[#5665F5] mt-0.5">
                          {selectedMember.role}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 self-center md:self-start bg-[#F6F5FF] px-3.5 py-1.5 rounded-xl border border-[#E9EAF2]">
                        <Briefcase className="w-4 h-4 text-[#5665F5]" />
                        <span className="text-xs font-bold text-[#172033]">
                          {selectedMember.assignedProjectsCount || 0} Assigned Projects
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[#737B91] leading-relaxed max-w-3xl">
                      {selectedMember.bio || 'Core engineering specialist committed to high-performance code, zero bugs, and modern digital architectures.'}
                    </p>

                    {/* Skills */}
                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5 pt-1">
                      {selectedMember.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-lg bg-[#F6F5FF] border border-[#E9EAF2] text-xs font-semibold text-[#172033]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Role Responsibilities & Studio Delivery Box */}
                    {selectedRoleInfo && (
                      <div className="mt-2 p-4 rounded-2xl bg-gradient-to-br from-[#F6F5FF]/90 via-white to-[#DFF7FF]/40 border border-[#E9EAF2] space-y-2.5 text-left">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5665F5] flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5" />
                            <span>Role Focus &amp; Core Deliverables</span>
                          </span>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            In-House Core Team
                          </span>
                        </div>
                        <p className="text-xs text-[#475569] leading-relaxed">
                          {selectedRoleInfo.summary}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-0.5">
                          {selectedRoleInfo.highlights.map((item) => (
                            <div
                              key={item}
                              className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E9EAF2] text-[11px] font-semibold text-[#172033] flex items-center gap-1.5 shadow-2xs"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#5665F5] shrink-0" />
                              <span className="truncate">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Footer Actions */}
                    <div className="pt-4 border-t border-[#E9EAF2] flex flex-wrap items-center justify-center md:justify-between gap-3 sm:gap-4">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-[#737B91]">Billing Rate:</span>
                        <span className="font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                          Based on Work Scope (₹ INR)
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <a
                          href={selectedMember.githubUrl || 'https://github.com'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
                        >
                          <Code2 className="w-4 h-4 text-[#5665F5]" />
                          <span>GitHub Profile</span>
                          <ExternalLink className="w-3 h-3 text-[#737B91]" />
                        </a>

                        <a
                          href={selectedMember.linkedinUrl || 'https://linkedin.com'}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2 rounded-xl border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
                        >
                          <Globe className="w-4 h-4 text-blue-600" />
                          <span>LinkedIn</span>
                          <ExternalLink className="w-3 h-3 text-[#737B91]" />
                        </a>

                        <Link
                          href="/projects/new"
                          className="px-5 py-2 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold transition-all shadow-md shadow-[#5665F5]/25 flex items-center gap-1.5"
                        >
                          <span>Place Project</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </ScrollReveal>
        )}

        {/* MODE 2: CONTINUOUS FLOWING MARQUEE TRACK */}
        {viewMode === 'flow' && (
          <div className="mb-14 overflow-hidden py-4">
            <div className="relative w-full overflow-hidden mask-radial-edges">
              <div className="animate-marquee-flow gap-5">
                {[...teamMembers, ...teamMembers].map((member, i) => (
                  <div
                    key={`${member.id}-${i}`}
                    onClick={() => setActiveIndex(i % totalMembers)}
                    className="w-[260px] rounded-3xl p-3.5 bg-white border border-[#E9EAF2] hover:border-[#5665F5]/50 shadow-md hover:shadow-xl transition-all duration-300 flex-shrink-0 cursor-pointer flex flex-col justify-between group hover:-translate-y-1.5"
                  >
                    <div>
                      <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F6F5FF] to-[#E9EAF2] border border-[#E9EAF2] mb-3 flex items-center justify-center">
                        {member.avatar ? (
                          <img
                            src={member.avatar}
                            alt={member.name}
                            style={{
                              transform: `scale(${member.avatarScale ?? 1})`,
                              transformOrigin: 'center center',
                            }}
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#5665F5] shadow-xs">
                            <User className="w-6 h-6 text-[#5665F5]" />
                          </div>
                        )}
                        <span className="absolute top-2 right-2 z-20 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E9EAF2] text-[9px] font-bold text-emerald-700">
                          Active
                        </span>
                      </div>

                      <h4 className="font-extrabold text-sm text-[#172033] group-hover:text-[#5665F5] transition-colors truncate">
                        {member.name}
                      </h4>
                      <p className="text-[11px] font-bold text-[#5665F5] truncate mt-0.5">
                        {member.role}
                      </p>
                    </div>

                    <div className="pt-2.5 mt-3 border-t border-[#E9EAF2] flex items-center justify-between text-[11px]">
                      <span className="text-[#737B91] font-medium">
                        {member.assignedProjectsCount || 0} Projects
                      </span>
                      <span className="text-[#5665F5] font-bold group-hover:translate-x-0.5 transition-transform flex items-center">
                        <span>Inspect</span>
                        <ArrowRight className="w-3 h-3 ml-0.5" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-[#737B91] text-center mt-4">
              Hover over cards to pause the stream • Click any specialist to inspect
            </p>
          </div>
        )}

        {/* MODE 3: CLASSIC GRID MODE */}
        {viewMode === 'grid' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-7">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-3xl border border-[#E9EAF2] hover:border-[#5665F5]/40 p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 relative overflow-hidden"
              >
                <div>
                  {/* Large Prominent Photo Area */}
                  <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br from-[#F6F5FF] via-slate-50 to-[#E9EAF2] border border-[#E9EAF2] mb-5 flex items-center justify-center group-hover:border-[#5665F5]/40 transition-all shadow-inner">
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={member.name}
                        style={{
                          transform: `scale(${member.avatarScale ?? 1})`,
                          transformOrigin: 'center center',
                        }}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center p-6 text-center space-y-2.5">
                        <div className="w-20 h-20 rounded-2xl bg-white border border-[#E9EAF2] shadow-sm flex items-center justify-center text-[#5665F5] group-hover:scale-110 transition-transform">
                          <User className="w-10 h-10 text-[#5665F5]/70" />
                        </div>
                        <div className="text-sm font-bold text-[#172033]">
                          {member.name}
                        </div>
                        <span className="text-[11px] font-medium text-[#737B91] bg-white px-3 py-1 rounded-full border border-[#E9EAF2] shadow-xs flex items-center gap-1.5">
                          <Camera className="w-3.5 h-3.5 text-[#5665F5]" />
                          <span>Photo uploadable in Super Admin</span>
                        </span>
                      </div>
                    )}

                  </div>

                  {/* Profile Info Header */}
                  <div className="mb-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-extrabold text-lg text-[#172033] group-hover:text-[#5665F5] transition-colors leading-tight">
                          {member.name}
                        </h3>
                        <p className="text-xs font-bold text-[#5665F5] mt-1">
                          {member.role}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] text-[#737B91] font-semibold bg-[#F6F5FF] px-2.5 py-1 rounded-lg border border-[#E9EAF2] shrink-0">
                        <Briefcase className="w-3 h-3 text-[#5665F5]" />
                        <span>{member.assignedProjectsCount || 0} Projects</span>
                      </div>
                    </div>

                    {/* Bio */}
                    <p className="text-xs text-[#737B91] leading-relaxed mt-2.5 line-clamp-2">
                      {member.bio || 'Core engineering specialist committed to high-performance code and clean design.'}
                    </p>
                  </div>

                  {/* Skills Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {member.skills.slice(0, 5).map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-lg bg-[#F6F5FF] border border-[#E9EAF2] text-[11px] font-semibold text-[#172033]"
                      >
                        {skill}
                      </span>
                    ))}
                    {member.skills.length > 5 && (
                      <span className="px-2 py-1 rounded-lg bg-[#5665F5]/10 text-[10px] font-bold text-[#5665F5]">
                        +{member.skills.length - 5}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Actions: GitHub, LinkedIn & Rate */}
                <div className="pt-4 border-t border-[#E9EAF2] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#737B91] font-medium text-[11px]">Pricing Model:</span>
                    <span className="font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 text-[11px]">
                      Based on Work Scope (₹ INR)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={member.githubUrl || 'https://github.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-xl border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs"
                      title={`View ${member.name}'s GitHub Profile`}
                    >
                      <Code2 className="w-3.5 h-3.5 text-[#5665F5]" />
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3 text-[#737B91]" />
                    </a>

                    <a
                      href={member.linkedinUrl || 'https://linkedin.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-xl border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-xs"
                      title={`View ${member.name}'s LinkedIn Profile`}
                    >
                      <Globe className="w-3.5 h-3.5 text-blue-600" />
                      <span>LinkedIn</span>
                      <ExternalLink className="w-3 h-3 text-[#737B91]" />
                    </a>

                    <Link
                      href="/projects/new"
                      className="p-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white transition-all shadow-sm shadow-[#5665F5]/25 flex items-center justify-center shrink-0"
                      title="Discuss & Place Project"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
