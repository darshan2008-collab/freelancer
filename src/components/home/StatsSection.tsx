'use client';

import React from 'react';
import { Users, CheckCircle, Building2, Grid } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function StatsSection() {
  const { siteContent } = useApp();

  const stats = [
    {
      label: 'In-House Specialists',
      value: siteContent?.totalFreelancers || '7 Core Specialists',
      description: 'Dedicated Hardware, Software, Security, UI/UX & Video team',
      icon: Users,
      gradient: 'from-blue-500 to-indigo-600',
    },
    {
      label: 'Core Solutions',
      value: siteContent?.techCategories || '3 Core Pillars',
      description: 'Hardware Solutions, Software Solutions & 4K Video Editing',
      icon: CheckCircle,
      gradient: 'from-purple-500 to-pink-600',
    },
    {
      label: 'Transparent Pricing',
      value: siteContent?.completedProjects || 'Custom ₹ INR Quotes',
      description: 'Quoted directly based on your project work scope',
      icon: Building2,
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
      label: 'Direct Client Delivery',
      value: siteContent?.activeClients || 'Dedicated Support',
      description: '100% in-house team delivery — built strictly by our specialists',
      icon: Grid,
      gradient: 'from-amber-500 to-orange-600',
    },
  ];

  return (
    <section className="py-12 bg-[#F6F5FF] border-y border-[#E9EAF2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 border border-[#E9EAF2] shadow-sm hover:shadow-md transition-all hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-[#5665F5] bg-[#F6F5FF] px-2.5 py-1 rounded-full border border-[#5665F5]/15">
                    Metric #{idx + 1}
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-[#172033] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-[#172033] mt-1">
                  {stat.label}
                </div>
                <p className="text-xs text-[#737B91] mt-1.5 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
