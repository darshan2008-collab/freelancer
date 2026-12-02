'use client';

import React from 'react';
import Link from 'next/link';
import ScrollReveal from '@/components/common/ScrollReveal';
import {
  FileText,
  Users,
  CheckCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';

function WorkerSilhouette({ step }: { step: string }) {
  if (step === '01') {
    // Full-card realistic silhouette: Creator leaning in ergonomic chair typing on laptop
    return (
      <svg viewBox="0 0 280 340" className="w-full h-full" preserveAspectRatio="xMidYMax slice" fill="currentColor" aria-hidden="true">
        {/* Subtle Desk Surface */}
        <path d="M18 286h244v10H18z" opacity="0.85" />
        <path d="M46 296h12v44H46zM220 296h12v44h-12z" opacity="0.6" />
        {/* Ergonomic Chair */}
        <path d="M36 196c-8 0-14 7-13 15l10 66c1 6 6 10 12 10h34v-12H50l-9-64c-1-8-6-15-5-15z" opacity="0.7" />
        <rect x="52" y="287" width="10" height="32" rx="3" opacity="0.65" />
        <path d="M34 320h46v8H34z" opacity="0.65" />
        {/* Realistic Seated Person Profile */}
        <g className="zw-worker-bob">
          {/* Sculpted Head & Hair */}
          <path d="M98 118c-14 0-24 10-25 24-1 9 2 17 7 22l-2 14h24l3-12c8-2 14-9 15-18 1-6-1-11-3-14 2-6-3-16-19-16z" />
          {/* Torso / Hoodie Silhouette */}
          <path d="M72 178c-14 6-22 24-22 48v44h58l8-42c3-16-2-36-14-46l-8-4H72z" />
          {/* Bent Arm & Hand Typing */}
          <g className="zw-worker-arm">
            <path d="M98 194l30 34c4 4 9 6 15 6h28c4 0 7 3 7 6s-3 6-7 6h-33c-9 0-17-4-23-10l-28-30 11-12z" />
          </g>
        </g>
        {/* Sleek Open Laptop */}
        <path d="M168 274h72l26-54c2-4-1-8-5-8h-58c-4 0-7 2-9 6l-26 56z" opacity="0.95" />
        <path d="M150 278h88c4 0 7 3 7 8H144c0-5 3-8 6-8z" />
        {/* Coffee Mug */}
        <path d="M242 262h16v24h-16z" opacity="0.8" />
        <path d="M258 266c5 0 8 3 8 8s-3 8-8 8" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.8" />
        {/* Floating Idea Light Rays */}
        <g className="zw-worker-spark" opacity="0.75">
          <circle cx="212" cy="148" r="10" />
          <path d="M212 126v10M192 135l7 7M232 135l-7 7M184 152h10M230 152h10" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    );
  }
  if (step === '02') {
    // Full-card realistic silhouette: Strategist standing beside glass analytics board
    return (
      <svg viewBox="0 0 280 340" className="w-full h-full" preserveAspectRatio="xMidYMax slice" fill="currentColor" aria-hidden="true">
        {/* Sleek Standing Glass Analytics Board */}
        <rect x="132" y="114" width="124" height="106" rx="10" fill="none" stroke="currentColor" strokeWidth="5" opacity="0.85" />
        <rect x="190" y="220" width="8" height="114" opacity="0.65" />
        <rect x="164" y="328" width="60" height="8" rx="4" opacity="0.7" />
        {/* Animated Rising Quote / Chart Bars */}
        <rect x="154" y="174" width="14" height="30" rx="3" className="zw-worker-bar" />
        <rect x="178" y="156" width="14" height="48" rx="3" className="zw-worker-bar" style={{ animationDelay: '0.25s' }} />
        <rect x="202" y="140" width="14" height="64" rx="3" className="zw-worker-bar" style={{ animationDelay: '0.5s' }} />
        <rect x="226" y="128" width="14" height="76" rx="3" className="zw-worker-bar" style={{ animationDelay: '0.75s' }} />
        {/* Realistic Standing Strategist Silhouette */}
        <g className="zw-worker-bob">
          {/* Head & Hair */}
          <path d="M74 108c-13 0-22 10-22 23 0 9 4 16 9 20v12h24v-11c7-3 12-11 12-21 0-13-9-23-23-23z" />
          {/* Tailored Jacket / Torso */}
          <path d="M46 168c-10 4-16 16-16 32l-4 60h18l6 76h20l6-56 8 56h20l6-76h14l-4-58c-2-16-8-28-20-34l-14-4H60l-14 4z" />
          {/* Pointing Arm toward Analytics Board */}
          <g className="zw-worker-arm">
            <path d="M92 184l48-18c4-2 9 0 11 4 2 4 0 9-4 11l-48 20-7-17z" />
          </g>
        </g>
      </svg>
    );
  }
  if (step === '03') {
    // Full-card realistic silhouette: Engineer with headphones coding at dual-monitor studio desk
    return (
      <svg viewBox="0 0 280 340" className="w-full h-full" preserveAspectRatio="xMidYMax slice" fill="currentColor" aria-hidden="true">
        {/* Studio Desk */}
        <path d="M14 282h252v10H14z" opacity="0.85" />
        {/* Dual Monitors */}
        <rect x="116" y="168" width="68" height="48" rx="5" opacity="0.9" />
        <rect x="190" y="174" width="62" height="44" rx="5" opacity="0.8" />
        <path d="M146 216h8v20h-8zM217 218h8v18h-8z" opacity="0.7" />
        <path d="M132 236h36v5h-36zM204 236h34v5h-34z" opacity="0.7" />
        {/* Animated Code Lines Pulse */}
        <g className="zw-worker-spark" opacity="0.7">
          <rect x="128" y="146" width="38" height="5" rx="2.5" />
          <rect x="174" y="146" width="22" height="5" rx="2.5" />
          <rect x="204" y="152" width="32" height="5" rx="2.5" />
        </g>
        {/* Engineer Silhouette with Headphones */}
        <g className="zw-worker-bob">
          {/* Head + Headphones Arc */}
          <path d="M74 134c-14 0-24 11-24 25 0 10 4 18 11 22v12h24v-11c8-4 13-12 13-23 0-14-10-25-24-25z" />
          <path d="M48 158c0-16 12-28 26-28s26 12 26 28" fill="none" stroke="currentColor" strokeWidth="5" />
          <rect x="44" y="150" width="9" height="18" rx="4" />
          <rect x="95" y="150" width="9" height="18" rx="4" />
          {/* Shoulders & Torso */}
          <path d="M40 198c-12 8-18 26-18 48v36h76l6-40c2-18-4-34-16-44l-14-6H54l-14 6z" />
          {/* Typing Arms */}
          <g className="zw-worker-arm">
            <path d="M84 216l42 36c4 3 9 5 14 5h26c4 0 7 3 7 6s-3 6-7 6h-30c-9 0-18-4-25-10l-38-32 11-11z" />
          </g>
        </g>
      </svg>
    );
  }
  // Card 04: Full-card realistic silhouette: Specialist launching live delivery & tracking milestones
  return (
    <svg viewBox="0 0 280 340" className="w-full h-full" preserveAspectRatio="xMidYMax slice" fill="currentColor" aria-hidden="true">
      {/* Vertical Live Telemetry Screen */}
      <rect x="148" y="132" width="108" height="138" rx="12" fill="none" stroke="currentColor" strokeWidth="5" opacity="0.85" />
      <rect x="196" y="270" width="12" height="62" opacity="0.65" />
      <rect x="170" y="326" width="64" height="8" rx="4" opacity="0.7" />
      {/* Animated Rocket / Live Launch Inside Display */}
      <g className="zw-worker-spark">
        <path d="M206 154c14 14 18 36 8 54l-16-7-14 9c-4-20 4-40 22-56z" />
        <path d="M182 218l-10 14M202 222l-6 16" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>
      {/* Confident Standing Specialist */}
      <g className="zw-worker-bob">
        <path d="M76 112c-13 0-23 10-23 23 0 9 4 17 10 21v12h24v-11c7-4 12-12 12-22 0-13-10-23-23-23z" />
        <path d="M46 172c-10 5-16 17-16 33l-4 58h18l6 72h20l6-54 8 54h20l6-72h12l-4-56c-2-16-8-29-20-35l-14-4H60l-14 4z" />
        <g className="zw-worker-arm">
          <path d="M94 188l44-24c4-2 9-1 12 3 2 4 1 9-3 12l-45 25-8-16z" />
        </g>
      </g>
    </svg>
  );
}

export default function Slide4HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Share Idea & Place Project',
      description: 'Tell us your hardware, software, or video editing requirements along with your timeline and goals.',
      icon: FileText,
      highlight: 'Takes < 2 minutes'
    },
    {
      step: '02',
      title: 'Scope Review & ₹ INR Quote',
      description: 'Our team evaluates your idea and shares a clear, transparent quote in Indian Rupees (₹) with zero hidden fees.',
      icon: Sparkles,
      highlight: 'Transparent ₹ INR'
    },
    {
      step: '03',
      title: 'In-House Team Execution',
      description: 'Your project is directly built by our specialized core team (Hardware, Full Stack, Security, UI/UX & Video) — zero outsourcing.',
      icon: Users,
      highlight: 'Our Core Team'
    },
    {
      step: '04',
      title: 'Track Live & Final Delivery',
      description: 'Follow every milestone inside your Client Dashboard, review previews, and receive the completed product.',
      icon: CheckCircle,
      highlight: 'Guaranteed Quality'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-[#F6F5FF] border-b border-[#E9EAF2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] dark:text-white tracking-tight leading-[1.1]">
            How We Turn Your{' '}
            <span className="heading-gradient-shimmer bg-gradient-to-r from-[#CA8A04] via-[#FACC15] to-[#CA8A04] dark:from-[#FACC15] dark:via-[#FEF08A] dark:to-[#EAB308] bg-clip-text text-transparent">
              Idea Into Reality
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
            No hiring hassle or bidding chaos. Simply share your idea, place your project, and our in-house team delivers it cleanly.
          </p>
        </ScrollReveal>

        {/* 4 Connected Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, idx) => {
            const Icon = item.icon;

            return (
              <ScrollReveal key={item.step} variant="fade-up" delay={idx * 90}>
                <div
                  className="how-wave-card bg-white dark:bg-[#0D0D10] rounded-3xl p-6 border border-[#E9EAF2] dark:border-zinc-800 hover:border-[#FACC15] shadow-sm relative group flex flex-col justify-between hover:-translate-y-1.5 h-full cursor-pointer"
                >
                  {/* Full-Card Animated Black Silhouette Worker in Background */}
                  <div className="absolute inset-0 z-[1] pointer-events-none text-[#09090B]/[0.07] dark:text-[#FACC15]/[0.09] group-hover:text-[#09090B]/[0.24] dark:group-hover:text-[#09090B]/[0.26] transition-all duration-500 overflow-hidden rounded-3xl">
                    <WorkerSilhouette step={item.step} />
                  </div>

                <div className="relative z-[2]">
                  {/* Step pill & icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-2xl bg-[#FEFCE8] dark:bg-zinc-800 group-hover:bg-black/15 dark:group-hover:bg-black/15 text-[#CA8A04] dark:text-[#FACC15] group-hover:text-[#09090B] dark:group-hover:text-[#09090B] flex items-center justify-center font-black text-sm transition-colors duration-500 shadow-sm">
                      {item.step}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#CA8A04] dark:text-[#FACC15] group-hover:text-[#09090B] dark:group-hover:text-[#09090B] bg-[#FEFCE8] dark:bg-zinc-800 group-hover:bg-black/15 dark:group-hover:bg-black/15 px-2.5 py-1 rounded-full border border-yellow-500/20 group-hover:border-black/25 dark:group-hover:border-black/25 transition-colors duration-500">
                      {item.highlight}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-yellow-400/15 group-hover:bg-black/15 dark:group-hover:bg-black/15 text-[#CA8A04] dark:text-[#FACC15] group-hover:text-[#09090B] dark:group-hover:text-[#09090B] flex items-center justify-center mb-4 transition-colors duration-500">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-bold text-base text-[#172033] dark:text-white mb-2 group-hover:text-[#09090B] dark:group-hover:text-[#09090B] transition-colors duration-500">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#737B91] dark:text-zinc-400 group-hover:text-[#09090B]/85 dark:group-hover:text-[#09090B]/85 leading-relaxed transition-colors duration-500">
                    {item.description}
                  </p>
                </div>

                <div className="relative z-[2] mt-6 pt-4 border-t border-[#E9EAF2] dark:border-zinc-800 group-hover:border-black/20 dark:group-hover:border-black/20 flex items-center justify-between text-xs font-bold text-[#CA8A04] dark:text-[#FACC15] group-hover:text-[#09090B] dark:group-hover:text-[#09090B] transition-colors duration-500">
                  <Link href="/projects/new" className="flex items-center gap-1 hover:underline">
                    <span>Place Project</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
