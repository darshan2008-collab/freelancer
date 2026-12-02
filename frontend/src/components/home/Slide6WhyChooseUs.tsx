'use client';

import React from 'react';
import {
  ShieldCheck,
  Lock,
  Receipt,
  MessageSquareCode,
  KanbanSquare,
  HeadphonesIcon,
  Sparkles,
  CheckCircle2,
  Zap,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import ScrollReveal from '@/components/common/ScrollReveal';

export default function Slide6WhyChooseUs() {
  const features = [
    {
      title: 'Dedicated In-House Core Team',
      description: 'Your project is executed strictly by our core specialists across Hardware, Software, Security, UI/UX, and Video Editing — zero third-party outsourcing.',
      icon: ShieldCheck,
      gradient: 'from-blue-500 to-indigo-600',
      badge: 'Core Specialists'
    },
    {
      title: 'Hardware & Software Under One Roof',
      description: 'From custom IoT/PCB hardware solutions to scalable full-stack web & mobile apps, everything is engineered cohesively by one team.',
      icon: Zap,
      gradient: 'from-purple-500 to-fuchsia-600',
      badge: 'Full Spectrum'
    },
    {
      title: 'Transparent Indian Rupee (₹) Quotes',
      description: 'Every project is quoted clearly in Indian Rupees (₹ INR) based strictly on your project scope — no hidden platform markups or dollar conversions.',
      icon: Receipt,
      gradient: 'from-emerald-500 to-teal-600',
      badge: 'Scope Based ₹'
    },
    {
      title: 'Direct Team Communication',
      description: 'Share ideas, review progress updates, and coordinate directly with the lead engineers and editors working on your project.',
      icon: MessageSquareCode,
      gradient: 'from-amber-500 to-orange-600',
      badge: 'Direct Sync'
    },
    {
      title: 'Real-Time Project Tracking',
      description: 'Follow every milestone, task status, and deliverable upload live inside your Client Dashboard from kickoff to final delivery.',
      icon: KanbanSquare,
      gradient: 'from-sky-500 to-blue-600',
      badge: 'Live Tracking'
    },
    {
      title: 'Reliable Support & Maintenance',
      description: 'Dedicated technical support, bug fixes, security hardening, and post-launch assistance tailored to your exact product.',
      icon: HeadphonesIcon,
      gradient: 'from-rose-500 to-pink-600',
      badge: 'Dedicated Support'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-[#F6F5FF] border-y border-[#E9EAF2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] dark:text-white tracking-tight leading-[1.1]">
            Why Clients Trust{' '}
            <span className="heading-gradient-shimmer bg-gradient-to-r from-[#CA8A04] via-[#FACC15] to-[#CA8A04] dark:from-[#FACC15] dark:via-[#FEF08A] dark:to-[#EAB308] bg-clip-text text-transparent">
              Our Core Team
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
            Built as a tightly integrated Hardware, Software & Video Editing studio focused entirely on delivering your ideas reliably.
          </p>
        </ScrollReveal>

        {/* 6 Feature Cards Animated Slider */}
        <ScrollReveal variant="fade-up" delay={120}>
          <div
            className="why-slider"
            style={
              {
                '--width': '360px',
                '--height': '295px',
                '--quantity': features.length,
              } as React.CSSProperties
            }
          >
          <div className="list">
            {features.map((feat, idx) => {
              const Icon = feat.icon;

              return (
                <div
                  key={feat.title}
                  className="item"
                  style={{ '--position': idx + 1 } as React.CSSProperties}
                >
                  <div className="w-full h-full bg-white rounded-3xl p-6 border border-[#E9EAF2] hover:border-[#5665F5] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#5665F5] bg-[#F6F5FF] px-2.5 py-1 rounded-full border border-[#5665F5]/15">
                          {feat.badge}
                        </span>
                      </div>

                      <h3 className="font-bold text-base text-[#172033] group-hover:text-[#5665F5] transition-colors mb-2">
                        {feat.title}
                      </h3>

                      <p className="text-xs text-[#737B91] leading-relaxed line-clamp-3">
                        {feat.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E9EAF2] flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Verified Standard</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
