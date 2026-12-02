'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import ScrollReveal from '@/components/common/ScrollReveal';
import {
  Code2,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Globe,
  Share2,
  ExternalLink,
  Heart,
  Sparkles,
  Lock
} from 'lucide-react';

export default function Footer() {
  const { siteContent } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#F6F5FF] border-t border-[#E9EAF2] pt-16 pb-12 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter & Value Proposition Banner */}
        <ScrollReveal variant="fade-up">
          <div className="bg-gradient-to-r from-white via-[#FEFCE8] to-[#FEF9C3]/60 dark:from-[#121215] dark:via-[#18181B] dark:to-[#121215] rounded-3xl p-8 sm:p-10 border border-[#E9EAF2] dark:border-zinc-800 shadow-sm mb-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-xs font-semibold mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Hardware, Software &amp; Video Editing Updates</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight">
                Have an idea? Share your project with our team.
              </h3>
              <p className="text-xs sm:text-sm text-[#737B91] mt-2">
                Subscribe for updates on our latest hardware builds, software architectures, and creative video production showcases.
              </p>
            </div>

            <div className="w-full lg:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-2xl text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>You are subscribed! Welcome to ZeroWatts Weekly.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 max-w-md w-full">
                  <input
                    type="email"
                    required
                    placeholder="Enter your work email..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-4 py-3 rounded-2xl bg-white border border-[#E9EAF2] text-xs text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5] flex-1 shadow-sm"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-2xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md shadow-[#5665F5]/25 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
              <p className="text-[11px] text-[#737B91] mt-2 flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#5665F5]" />
                Zero spam. Unsubscribe anytime with 1-click.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-[#E9EAF2]">
          {/* Brand Info */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center mb-4 group">
              <img
                src="/zerowatts-logo.jpg"
                alt={siteContent?.studioName || 'ZeroWatts'}
                className="h-11 sm:h-12 w-auto object-contain rounded-xl bg-black p-0.5 shadow-md shadow-black/20 group-hover:scale-[1.02] transition-transform duration-300"
              />
            </Link>
            <p className="text-xs text-[#737B91] leading-relaxed max-w-sm mb-3">
              An integrated studio team delivering custom Hardware Solutions, Software Development, Cybersecurity, and 4K Video Editing — priced transparently in Indian Rupees (₹ INR).
            </p>
            <p className="text-[11px] font-semibold text-[#5665F5] mb-6">
              {(!siteContent?.contactEmail || siteContent.contactEmail === 'studio@devsphere.studio' ? 'zerowatts26@gmail.com' : siteContent.contactEmail)} • {(!siteContent?.contactPhone || siteContent.contactPhone === '+91 98765 43210' ? '+91 93614 19837' : siteContent.contactPhone)}
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/zerowatts._org/?utm_source=ig_web_button_share_sheet"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-xl bg-white dark:bg-zinc-900 border border-[#E9EAF2] dark:border-zinc-800 text-[#172033] dark:text-[#FACC15] hover:text-[#CA8A04] dark:hover:text-[#09090B] hover:bg-[#FEFCE8] dark:hover:bg-[#FACC15] hover:border-[#FACC15] flex items-center justify-center transition-all shadow-sm"
                aria-label="ZeroWatts Instagram"
                title="Follow us on Instagram"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white border border-[#E9EAF2] text-[#172033] hover:text-[#5665F5] hover:border-[#5665F5] flex items-center justify-center transition-all shadow-sm"
                aria-label="GitHub Repository"
              >
                <Code2 className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white border border-[#E9EAF2] text-[#172033] hover:text-[#5665F5] hover:border-[#5665F5] flex items-center justify-center transition-all shadow-sm"
                aria-label="Social Channel"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-xl bg-white border border-[#E9EAF2] text-[#172033] hover:text-[#5665F5] hover:border-[#5665F5] flex items-center justify-center transition-all shadow-sm"
                aria-label="Enterprise Network"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* For Clients */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#172033] mb-4">
              For Clients
            </h4>
            <ul className="space-y-2.5 text-xs text-[#737B91]">
              <li>
                <Link href="/projects/new" className="hover:text-[#5665F5] font-semibold text-[#5665F5] transition-colors">
                  Place Your Project Idea →
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#5665F5] transition-colors">
                  Client Sign In / Sign Up
                </Link>
              </li>
              <li>
                <Link href="/dashboard/client" className="hover:text-[#5665F5] transition-colors">
                  Track My Orders
                </Link>
              </li>
              <li>
                <Link href="/#why-choose-us" className="hover:text-[#5665F5] transition-colors">
                  Why Work With Us
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-[#5665F5] transition-colors">
                  How Our Team Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#172033] mb-4">
              Our Solutions
            </h4>
            <ul className="space-y-2.5 text-xs text-[#737B91]">
              <li>
                <Link href="/projects/new?category=Hardware+Solutions" className="hover:text-[#5665F5] transition-colors">
                  Hardware Solutions
                </Link>
              </li>
              <li>
                <Link href="/projects/new?category=Full+Stack+Development" className="hover:text-[#5665F5] transition-colors">
                  Software Solutions
                </Link>
              </li>
              <li>
                <Link href="/projects/new?category=Video+Editing" className="hover:text-[#5665F5] transition-colors">
                  4K Video Editing
                </Link>
              </li>
              <li>
                <Link href="/projects/new?category=Cybersecurity" className="hover:text-[#5665F5] transition-colors">
                  Website Security
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-[#5665F5] transition-colors">
                  All Service Pillars
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Team Specialties */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#172033] mb-4">
              Tech &amp; Creative Stack
            </h4>
            <ul className="space-y-2.5 text-xs text-[#737B91]">
              <li>
                <Link href="/projects/new?category=Hardware+Solutions" className="hover:text-[#5665F5] transition-colors">
                  Embedded Systems &amp; IoT
                </Link>
              </li>
              <li>
                <Link href="/projects/new?category=Web+Development" className="hover:text-[#5665F5] transition-colors">
                  Next.js, React &amp; Full Stack
                </Link>
              </li>
              <li>
                <Link href="/projects/new?category=Mobile+App+Development" className="hover:text-[#5665F5] transition-colors">
                  Flutter &amp; Mobile Apps
                </Link>
              </li>
              <li>
                <Link href="/projects/new?category=Cybersecurity" className="hover:text-[#5665F5] transition-colors">
                  Security Audits &amp; Hardening
                </Link>
              </li>
              <li>
                <Link href="/projects/new?category=Video+Editing" className="hover:text-[#5665F5] transition-colors">
                  Premiere Pro &amp; Motion Design
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Trust Badges */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-[#737B91]">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <span className="flex items-center gap-1.5 text-emerald-700 font-semibold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 whitespace-nowrap">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>100% In-House Team Delivery</span>
            </span>
            <span className="whitespace-nowrap">© 2026 ZeroWatts. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-x-5 gap-y-2 whitespace-nowrap">
            <Link href="/#why-choose-us" className="hover:text-[#5665F5] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/#why-choose-us" className="hover:text-[#5665F5] transition-colors">
              Terms of Service
            </Link>
            <Link href="/login" className="hover:text-[#5665F5] font-semibold text-slate-800 transition-colors">
              Sign In / Portal
            </Link>
            <span className="flex items-center gap-1 text-[#737B91]">
              Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline shrink-0" /> by ZeroWatts
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
