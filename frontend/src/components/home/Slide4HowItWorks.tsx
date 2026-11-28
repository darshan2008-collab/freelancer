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
          <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] tracking-tight leading-[1.1]">
            How We Turn Your{' '}
            <span className="bg-gradient-to-r from-[#5665F5] via-[#7C66F5] to-[#06B6D4] bg-clip-text text-transparent">
              Idea Into Reality
            </span>
          </h2>
          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="h-1 w-16 rounded-full bg-gradient-to-r from-[#5665F5] to-[#8B5CF6]" />
            <span className="h-1 w-4 rounded-full bg-[#06B6D4]/60" />
            <span className="h-1 w-1.5 rounded-full bg-[#5665F5]/40" />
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
                  className="how-wave-card bg-white rounded-3xl p-6 border border-[#E9EAF2] hover:border-[#5665F5] shadow-sm relative group flex flex-col justify-between hover:-translate-y-1.5 h-full cursor-pointer"
                >
                <div className="relative z-[2]">
                  {/* Step pill & icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-10 h-10 rounded-2xl bg-[#F6F5FF] group-hover:bg-white/20 text-[#5665F5] group-hover:text-white flex items-center justify-center font-black text-sm transition-colors duration-500 shadow-sm">
                      {item.step}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#5665F5] group-hover:text-white bg-[#F6F5FF] group-hover:bg-white/20 px-2.5 py-1 rounded-full border border-[#5665F5]/15 group-hover:border-white/30 transition-colors duration-500">
                      {item.highlight}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-[#5665F5]/10 group-hover:bg-white/20 text-[#5665F5] group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-500">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-bold text-base text-[#172033] mb-2 group-hover:text-white transition-colors duration-500">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#737B91] group-hover:text-white/90 leading-relaxed transition-colors duration-500">
                    {item.description}
                  </p>
                </div>

                <div className="relative z-[2] mt-6 pt-4 border-t border-[#E9EAF2] group-hover:border-white/25 flex items-center justify-between text-xs font-bold text-[#5665F5] group-hover:text-white transition-colors duration-500">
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
