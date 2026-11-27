'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { ShieldCheck, UserCheck, Briefcase, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function RoleSwitcherBanner() {
  const { currentUser, switchRole } = useApp();

  return (
    <div className="bg-gradient-to-r from-[#5665F5] via-[#6366F1] to-[#8B5CF6] text-white py-1.5 px-4 text-xs font-medium border-b border-white/10 shadow-sm w-full">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Left Status info */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
          <span className="bg-white/20 text-white font-bold text-[10px] tracking-wide px-2 py-0.5 rounded-full uppercase shrink-0">
            Interactive Demo
          </span>
          <span className="hidden sm:inline text-white/90 text-[11px] whitespace-nowrap">
            Viewing as <strong className="text-white font-bold underline underline-offset-2">{currentUser.name}</strong> ({currentUser.role.toUpperCase()})
          </span>
        </div>

        {/* Right Switcher Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <span className="text-white/80 hidden lg:inline text-[11px] whitespace-nowrap mr-1">
            Quick Switch:
          </span>

          <button
            type="button"
            onClick={() => switchRole('client')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer ${
              currentUser.role === 'client'
                ? 'bg-white text-[#5665F5] shadow-sm font-bold'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <Briefcase className="w-3 h-3" />
            <span>Client</span>
          </button>

          <button
            type="button"
            onClick={() => switchRole('freelancer')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer ${
              currentUser.role === 'freelancer'
                ? 'bg-white text-[#5665F5] shadow-sm font-bold'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <UserCheck className="w-3 h-3" />
            <span>Freelancer</span>
          </button>

          <button
            type="button"
            onClick={() => switchRole('admin')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all flex items-center gap-1 whitespace-nowrap cursor-pointer ${
              currentUser.role === 'admin'
                ? 'bg-white text-[#5665F5] shadow-sm font-bold'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <ShieldCheck className="w-3 h-3" />
            <span>Admin</span>
          </button>

          <Link
            to={
              currentUser.role === 'client'
                ? '/dashboard/client'
                : currentUser.role === 'freelancer'
                ? '/dashboard/freelancer'
                : '/dashboard/admin'
            }
            className="ml-1 sm:ml-2 bg-[#172033] hover:bg-black text-white px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all inline-flex items-center gap-1 shadow-sm whitespace-nowrap"
          >
            <Sparkles className="w-3 h-3 text-[#A78BFA]" />
            <span>Go to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
