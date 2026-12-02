'use client';

import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import ScrollReveal from '@/components/common/ScrollReveal';
import { Sparkles, ArrowRight, Code2, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Slide8FinalCTA() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-white to-[#FEFCE8] dark:from-[#09090B] dark:to-[#09090B] relative overflow-hidden">
      <ScrollReveal variant="zoom-in" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#F59E0B] dark:from-[#18181B] dark:via-[#111114] dark:to-[#18181B] dark:border dark:border-yellow-400/30 p-8 sm:p-14 lg:p-20 text-[#09090B] dark:text-white shadow-2xl shadow-yellow-500/20 overflow-hidden text-center isolate">
          {/* Background Video Layer */}
          <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              poster="/videos/cta-frame0.jpg"
              preload="auto"
              className="w-full h-full object-cover object-center mix-blend-multiply dark:mix-blend-screen opacity-25 transform-gpu"
            >
              <source src="/videos/cta-bg.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/25 via-amber-400/15 to-yellow-500/25 dark:from-black/60 dark:via-black/50 dark:to-black/60 pointer-events-none" />
          </div>

          {/* Subtle background circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/15 dark:bg-yellow-400/10 rounded-full blur-2xl pointer-events-none z-[1]" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-2xl pointer-events-none z-[1]" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Have a Project Idea? Let&apos;s Build It Together.
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-[#09090B]/85 dark:text-zinc-300 font-medium leading-relaxed max-w-2xl mx-auto">
              Tell us what you need across Hardware Solutions, Software Development, or Video Editing. Place your project order and our core team will take care of everything.
            </p>

            {/* Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/projects/new"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#09090B] hover:bg-zinc-800 dark:bg-[#FACC15] dark:hover:bg-[#EAB308] text-white dark:text-[#09090B] font-extrabold text-sm shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <Code2 className="w-4 h-4 text-[#FACC15] dark:text-[#09090B]" />
                <span>Place Your Project Order</span>
              </Link>

              <Link
                href="/login"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#172033] hover:bg-[#111827] text-white font-extrabold text-sm shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <span>Client Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Trust points */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-white/80 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                Free Project Consultation
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                ₹ INR Scope-Based Pricing
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                Dedicated In-House Team
              </span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
