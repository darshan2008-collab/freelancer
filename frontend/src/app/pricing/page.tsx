'use client';

import React from 'react';
import Link from 'next/link';
import {
  Check,
  Sparkles,
  ArrowRight,
  Cpu,
  Code2,
  Video
} from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Idea Consultation & Quote',
      price: '₹0',
      period: 'free consultation',
      description: 'Submit your hardware, software, or video editing idea and get a clear work-scope breakdown from our team.',
      features: [
        'Share your requirements & vision in minutes',
        'Scope review by our in-house core team',
        'Clear Indian Rupee (₹ INR) custom estimate',
        'Zero obligation or consultation fees',
        'Dedicated project roadmap & timeline',
        'Direct communication with lead specialists'
      ],
      buttonText: 'Share Your Idea Free',
      popular: false
    },
    {
      name: 'Scope-Based Project Delivery',
      price: 'Custom ₹',
      period: 'based on work scope',
      description: 'End-to-end execution across Hardware Solutions, Full Stack Software, Cybersecurity, Mobile Apps & 4K Video Editing.',
      features: [
        '100% executed by our 7-member core team',
        'Hardware, Software & Video Editing support',
        'Milestone-by-milestone ₹ INR progress billing',
        'Live order status inside Client Dashboard',
        'Clean, well-tested production deliverables',
        'Zero hidden platform fees or dollar markups'
      ],
      buttonText: 'Place Your Project Order',
      popular: true
    },
    {
      name: 'Retainer & Ongoing Support',
      price: 'Custom ₹',
      period: 'monthly support',
      description: 'For businesses needing continuous hardware upgrades, software maintenance, security audits & regular video edits.',
      features: [
        'Priority turnaround for recurring work',
        'Monthly hardware & software maintenance',
        'Regular website security & health checks',
        'Dedicated weekly/monthly video editing edits',
        'Direct priority support channel',
        'Flexible billing in Indian Rupees (₹ INR)'
      ],
      buttonText: 'Request Support Quote',
      popular: false
    }
  ];

  return (
    <div className="bg-[#F6F5FF]/50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/10 text-[#5665F5] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transparent Indian Rupee (₹ INR) Pricing</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#172033] tracking-tight">
            Fair Pricing Based on Your Work Scope.
          </h1>
          <p className="text-sm sm:text-base text-[#737B91] mt-3">
            We quote every Hardware, Software &amp; Video Editing project transparently in Indian Rupees (₹ INR) based solely on what you need — no hidden fees or dollar conversions.
          </p>
        </div>

        {/* 3 Core Pillars Mini Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-2xl p-4 border border-[#E9EAF2] flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-xs text-[#172033]">Hardware Solutions</div>
              <div className="text-[11px] text-[#737B91]">Embedded, IoT &amp; PCB Builds</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-[#E9EAF2] flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#F6F5FF] text-[#5665F5] flex items-center justify-center shrink-0">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-xs text-[#172033]">Software Solutions</div>
              <div className="text-[11px] text-[#737B91]">Web, App, Full Stack &amp; Security</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-[#E9EAF2] flex items-center gap-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-xs text-[#172033]">Video Editing</div>
              <div className="text-[11px] text-[#737B91]">4K Edits, Reels &amp; Motion</div>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-3xl p-8 border transition-all duration-300 flex flex-col justify-between relative ${
                plan.popular
                  ? 'border-[#5665F5] ring-2 ring-[#5665F5]/20 shadow-xl'
                  : 'border-[#E9EAF2] shadow-sm hover:shadow-md'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#5665F5] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                  Most Common
                </span>
              )}

              <div>
                <h3 className="text-lg font-bold text-[#172033] mb-1">{plan.name}</h3>
                <p className="text-xs text-[#737B91] min-h-[36px]">{plan.description}</p>

                <div className="my-6">
                  <span className="text-4xl font-black text-[#172033]">{plan.price}</span>
                  <span className="text-xs text-[#737B91] ml-2">/ {plan.period}</span>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#E9EAF2]">
                  {plan.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs text-[#172033]">
                      <div className="w-4 h-4 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E9EAF2]">
                <Link
                  href="/projects/new"
                  className={`w-full py-3 rounded-2xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5 ${
                    plan.popular
                      ? 'bg-[#5665F5] hover:bg-[#4351E8] text-white shadow-[#5665F5]/25'
                      : 'bg-[#F6F5FF] hover:bg-[#EDE9FE] text-[#5665F5]'
                  }`}
                >
                  <span>{plan.buttonText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
