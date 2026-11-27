'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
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
  Search,
  ArrowRight,
  Sparkles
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

export default function CategoriesPage() {
  const { categories } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hardware, Software &amp; Video Editing</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#172033] tracking-tight">
            Our Dedicated Solutions &amp; Services
          </h1>
          <p className="text-xs sm:text-sm text-[#737B91] mt-2">
            Our in-house team delivers Hardware Solutions, Software Solutions (Web, Full Stack, Mobile Apps &amp; Cybersecurity), and Video Editing. Transparent quotes based on your project scope in Indian Rupees (₹).
          </p>

          <div className="mt-6 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services (e.g. Web Development, Video Editing)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-2xl bg-white border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5] shadow-sm"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {filtered.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Globe;

            return (
              <Link
                key={cat.id}
                href={`/projects/new?category=${encodeURIComponent(cat.name)}`}
                data-hover="Request Quote →"
                className="service-morph-card p-6 border border-[#E9EAF2] hover:border-[#5665F5] shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col justify-between min-h-[260px]"
              >
                <div className="relative z-[2]">
                  <div className="w-12 h-12 rounded-2xl bg-[#F6F5FF] text-[#5665F5] flex items-center justify-center shadow-sm mb-4">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-bold text-base text-[#172033] mb-2">
                    {cat.name}
                  </h3>

                  <p className="text-xs text-[#737B91] leading-relaxed line-clamp-3 mb-4">
                    {cat.description}
                  </p>
                </div>

                <div className="relative z-[2] pt-4 border-t border-[#E9EAF2] space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#737B91]">
                    <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      Based on Project Scope
                    </span>
                    <span className="font-bold text-[#172033]">₹ INR Quote</span>
                  </div>

                  <div className="w-full py-2 bg-[#F6F5FF] text-[#5665F5] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5">
                    <span>Request Service Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
