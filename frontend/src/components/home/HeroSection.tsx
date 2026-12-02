'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  Search,
  Sparkles,
  ArrowRight,
  Code2
} from 'lucide-react';

export default function HeroSection() {
  const router = useRouter();
  const { openAuthModal, siteContent } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);

  const primaryHighlight = siteContent?.heroHighlight || 'Video Editing Studio.';
  const rotatingHighlights = [
    primaryHighlight,
    'Full Stack Web Apps.',
    'Custom IoT Hardware.',
    'Cybersecurity Audits.',
  ];

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = rotatingHighlights[phraseIndex % rotatingHighlights.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && typedText === currentPhrase) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && typedText === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % rotatingHighlights.length);
      }, 300);
    } else {
      const speed = isDeleting ? 35 : 65;
      timeout = setTimeout(() => {
        setTypedText((prev) =>
          isDeleting
            ? currentPhrase.slice(0, prev.length - 1)
            : currentPhrase.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, phraseIndex, primaryHighlight]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/projects/new?title=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      router.push('/projects/new');
    }
  };

  const trendingTags = ['Hardware Solutions', 'Software Solutions', 'Full Stack', 'Cybersecurity', 'Mobile App', 'Video Editing'];

  return (
    <section id="hero-section" className="relative pt-8 pb-14 sm:pt-12 sm:pb-20 md:pt-20 md:pb-28 overflow-hidden bg-white dark:bg-[#09090B]">
      {/* Background Video Layer with Bright, Crisp Visibility & Clean Overlay */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="/videos/frame0.jpg"
          preload="auto"
          className="w-full h-full object-cover object-center opacity-90 sm:opacity-95 brightness-[0.92] contrast-[1.12] transform-gpu transition-opacity duration-700"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Light (Yellow & White) / Dark (Black & Yellow) Studio Overlay */}
        <div className="absolute inset-0 bg-[#FEFCE8]/35 dark:bg-[#09090B]/75 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/80 dark:from-[#09090B]/70 dark:via-[#09090B]/40 dark:to-[#09090B] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-400/10 via-transparent to-amber-500/10 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-[#E9EAF2] dark:border-zinc-800 shadow-sm mb-5 sm:mb-6 animate-pulse-subtle max-w-full">
            <span className="flex h-2 w-2 rounded-full bg-[#EAB308] dark:bg-[#FACC15]"></span>
            <span className="text-[11px] sm:text-xs font-bold text-[#172033] dark:text-white tracking-wide flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#CA8A04] dark:text-[#FACC15] shrink-0" />
              <span>{siteContent?.bannerAnnouncement || 'Hardware, Software & Video Editing Studio'}</span>
            </span>
            <span className="text-[9px] sm:text-[10px] bg-[#FEFCE8] dark:bg-zinc-800 text-[#CA8A04] dark:text-[#FACC15] font-semibold px-2 py-0.5 rounded-full border border-yellow-500/25">
              In-House Core Team
            </span>
          </div>

          {/* Main Headline with Smooth Typing Animation */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-[#0f172a] dark:text-white tracking-tight leading-[1.12] mb-4 sm:mb-6 [text-shadow:0_2px_18px_rgba(255,255,255,0.9)] dark:[text-shadow:0_2px_18px_rgba(0,0,0,0.9)]">
            {siteContent?.heroHeadline || 'Hardware, Software &'}{' '}
            <span className="block sm:inline-block min-h-[1.15em] [text-shadow:none]">
              <span className="bg-gradient-to-r from-[#B45309] via-[#D97706] to-[#EAB308] dark:from-[#FACC15] dark:via-[#FDE047] dark:to-[#FEF08A] bg-clip-text text-transparent [text-shadow:none]">
                {typedText}
              </span>
              <span
                aria-hidden="true"
                className="inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-[#EAB308] dark:bg-[#FACC15] ml-1 align-middle rounded-full animate-pulse"
              />
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-sm sm:text-lg md:text-xl text-[#334155] dark:text-zinc-300 font-semibold leading-relaxed max-w-2xl mx-auto mb-7 sm:mb-10 [text-shadow:0_1px_14px_rgba(255,255,255,0.9)] dark:[text-shadow:0_1px_12px_rgba(0,0,0,0.85)] px-1">
            {siteContent?.heroSubtext || 'Share your project idea with our dedicated in-house team. We engineer custom hardware solutions, scalable software applications, and 4K video edits — quoted transparently in ₹ INR.'}
          </p>

          {/* Two CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Link
              href="/projects/new"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#5665F5] hover:bg-[#4351E8] text-white font-bold text-sm shadow-xl shadow-[#5665F5]/25 hover:shadow-2xl hover:shadow-[#5665F5]/35 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <span>Place Your Project Idea</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/categories"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-[#F6F5FF] text-[#172033] font-bold text-sm border border-[#E9EAF2] hover:border-[#5665F5]/40 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <Code2 className="w-4 h-4 text-[#5665F5]" />
              <span>Explore Our Services</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <form
              onSubmit={handleSearch}
              className="glass-panel bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-xl border border-[#E9EAF2] flex flex-col sm:flex-row items-center gap-2"
            >
              <div className="relative flex-1 w-full flex items-center pl-3">
                <Search className="w-5 h-5 text-[#5665F5] flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Describe your idea (e.g. Hardware IoT, Website, Video Editing)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm text-[#172033] placeholder:text-[#737B91] bg-transparent focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-6 py-3 bg-[#172033] hover:bg-[#111827] text-white rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 flex-shrink-0 shadow-sm cursor-pointer"
              >
                <span>Start Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Trending tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-3 text-xs text-[#737B91]">
              <span className="font-semibold text-[#172033] text-[11px]">We Build:</span>
              {trendingTags.map((tag) => (
                <Link
                  key={tag}
                  href={`/projects/new?category=${encodeURIComponent(tag)}`}
                  className="px-2.5 py-1 rounded-full bg-white hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] border border-[#E9EAF2] text-[11px] font-medium transition-all"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
