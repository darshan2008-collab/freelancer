'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useApp } from '@/context/AppContext';
import {
  Star,
  ShieldCheck,
  MessageSquare,
  ExternalLink,
  Sparkles,
  ArrowRight,
  Code2,
  FolderGit2
} from 'lucide-react';

export default function Slide5TopRatedFreelancers() {
  const { users, currentUser, setActiveConversationId } = useApp();
  const topFreelancers = users
    .filter((u) => u.role === 'freelancer')
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Slide 5 • World-Class Engineering Talent</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#172033] tracking-tight">
              Top-Rated Software Architects & Tech Leads
            </h2>
            <p className="text-sm sm:text-base text-[#737B91] mt-2 max-w-2xl">
              Engineers with verified 4.9+ star ratings and enterprise-proven portfolios.
            </p>
          </div>

          <Link
            href="/freelancers"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#5665F5] hover:text-[#4351E8] group"
          >
            <span>Explore All Verified Engineers</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Top Freelancers Cards with Portfolio Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {topFreelancers.map((freelancer) => (
            <div
              key={freelancer.id}
              className="bg-white rounded-3xl border border-[#E9EAF2] hover:border-[#5665F5]/40 p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                {/* Header with Avatar and Rating */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-[#5665F5]/30 flex-shrink-0">
                      <Image
                        src={freelancer.avatar}
                        alt={freelancer.name}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        unoptimized
                      />
                      <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full" />
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-base text-[#172033] group-hover:text-[#5665F5] transition-colors">
                          {freelancer.name}
                        </h3>
                        <ShieldCheck className="w-4 h-4 text-[#5665F5]" />
                      </div>
                      <p className="text-xs font-medium text-[#737B91] line-clamp-1">
                        {freelancer.title}
                      </p>
                      <span className="inline-block mt-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        {freelancer.availability}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center text-amber-500 text-xs font-bold justify-end">
                      <Star className="w-3.5 h-3.5 fill-amber-500 mr-1" />
                      {freelancer.rating}
                    </div>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 font-bold block mt-1 whitespace-nowrap">
                      Based on Scope (₹ INR)
                    </span>
                  </div>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {freelancer.skills.slice(0, 5).map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg bg-[#F6F5FF] text-[#5665F5] text-[11px] font-medium border border-[#5665F5]/15"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Portfolio Preview Box */}
                <div className="p-4 rounded-2xl bg-[#F6F5FF]/70 border border-[#E9EAF2] mb-5">
                  <div className="flex items-center justify-between text-xs font-bold text-[#172033] mb-2">
                    <span className="flex items-center gap-1.5">
                      <FolderGit2 className="w-3.5 h-3.5 text-[#5665F5]" />
                      Featured Portfolio Project
                    </span>
                    <span className="text-[10px] font-bold text-[#5665F5] bg-white px-2 py-0.5 rounded-md border border-[#5665F5]/20">
                      Production Ready
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-[#172033] mb-1">
                    {freelancer.id === 'user-freelancer-1'
                      ? 'Autonomous Multi-Agent AI Workflow Engine'
                      : freelancer.id === 'user-freelancer-4'
                      ? 'Enterprise Vector Search & Hybrid RAG System'
                      : 'High-Concurrency Zero-Downtime Microservices'}
                  </h4>
                  <p className="text-[11px] text-[#737B91] line-clamp-2 leading-relaxed">
                    Production architecture handling 100k+ daily queries with sub-300ms latency, comprehensive test coverage, and Docker pipelines.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#E9EAF2] flex items-center gap-3">
                <Link
                  href="/dashboard/messages"
                  className="flex-1 py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-[#5665F5]/25 transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Contact Developer</span>
                </Link>

                <Link
                  href={`/freelancers?id=${freelancer.id}`}
                  className="px-4 py-2.5 rounded-xl border border-[#E9EAF2] hover:bg-[#F6F5FF] text-[#172033] text-xs font-semibold transition-all"
                >
                  View Profile
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
