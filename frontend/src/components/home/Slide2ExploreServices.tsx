'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import ScrollReveal from '@/components/common/ScrollReveal';
import {
  Globe,
  Layout,
  Server,
  Layers,
  Smartphone,
  ShieldCheck,
  Video,
  Film,
  Cpu,
  Code2,
  ArrowRight,
  Sparkles,
  Search,
  CheckCircle2
} from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  Globe,
  Layout,
  Server,
  Layers,
  Smartphone,
  ShieldCheck,
  Video,
  Film,
  Cpu,
  Code2
};

export default function Slide2ExploreServices() {
  const { categories } = useApp();
  const [filter, setFilter] = useState('');

  const filteredCategories = categories.filter((c) =>
    c.name.toLowerCase().includes(filter.toLowerCase()) ||
    c.description.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <section className="py-20 bg-[#F6F5FF] border-y border-[#E9EAF2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] dark:text-white tracking-tight leading-[1.1]">
            Our Dedicated{' '}
            <span className="heading-gradient-shimmer bg-gradient-to-r from-[#CA8A04] via-[#FACC15] to-[#CA8A04] dark:from-[#FACC15] dark:via-[#FEF08A] dark:to-[#EAB308] bg-clip-text text-transparent">
              Solutions & Services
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
            Our in-house team specializes in Hardware Solutions, Software Solutions (Web, Full Stack, Mobile Apps & Cybersecurity), and Video Editing. All work is quoted based on project scope in Indian Rupees (₹).
          </p>

          {/* Quick Filter */}
          <div className="mt-6 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services (e.g. Web Development, Video Editing)..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-white border border-[#E9EAF2] text-xs text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5] shadow-sm"
            />
          </div>
        </ScrollReveal>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category, idx) => {
            const IconComponent = ICON_MAP[category.icon] || Globe;

            return (
              <ScrollReveal key={category.id} variant="fade-up" delay={(idx % 3) * 80}>
                <Link
                  href={`/projects/new?category=${encodeURIComponent(category.name)}`}
                  data-hover="Order Service →"
                  className="service-morph-card p-6 border border-[#E9EAF2] hover:border-[#5665F5] shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col justify-between min-h-[250px] h-full"
                >
                <div className="relative z-[2]">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${category.gradient || 'from-[#5665F5] to-[#7C66F5]'} text-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-md`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                      Based on Scope
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-[#172033] mb-2">
                    {category.name}
                  </h3>

                  <p className="text-xs text-[#737B91] leading-relaxed line-clamp-3">
                    {category.description}
                  </p>
                </div>

                <div className="relative z-[2] mt-5 pt-4 border-t border-[#E9EAF2] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-700 font-semibold text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Custom Quote (₹ INR)</span>
                  </div>
                  <span className="text-[#5665F5] font-bold flex items-center gap-1">
                    <span>Order Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
