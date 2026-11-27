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
    <section className="py-20 bg-gradient-to-b from-white to-[#F6F5FF] relative overflow-hidden">
      <ScrollReveal variant="zoom-in" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-[#5665F5] via-[#7C66F5] to-[#A78BFA] p-8 sm:p-14 lg:p-20 text-white shadow-2xl overflow-hidden text-center isolate">
          {/* Background Video Layer synced with Indigo-Violet Gradient via mix-blend-multiply */}
          <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              poster="/videos/cta-frame0.jpg"
              preload="auto"
              className="w-full h-full object-cover object-center mix-blend-multiply opacity-35 transform-gpu"
            >
              <source src="/videos/cta-bg.mp4" type="video/mp4" />
            </video>
            {/* Subtle gradient vignette to keep center headline crystal clear */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#5665F5]/25 via-[#7C66F5]/15 to-[#A78BFA]/25 pointer-events-none" />
          </div>

          {/* Subtle background circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-2xl pointer-events-none z-[1]" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-2xl pointer-events-none z-[1]" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Slide 8 • Get Started Today</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Have a Project Idea? Let&apos;s Build It Together.
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed max-w-2xl mx-auto">
              Tell us what you need across Hardware Solutions, Software Development, or Video Editing. Place your project order and our core team will take care of everything.
            </p>

            {/* Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/projects/new"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-white/95 text-[#5665F5] font-extrabold text-sm shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
              >
                <Code2 className="w-4 h-4 text-[#5665F5]" />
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
