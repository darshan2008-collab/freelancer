'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import ScrollReveal from '@/components/common/ScrollReveal';
import { ExternalLink, Globe, Monitor, Sparkles } from 'lucide-react';

function getDomainLabel(url: string) {
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
    return parsed.hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export default function PreviousDoneProjects() {
  const { previousProjects } = useApp();
  const [livePreviewIds, setLivePreviewIds] = useState<Record<string, boolean>>({});
  const [failedImageIds, setFailedImageIds] = useState<Record<string, boolean>>({});

  if (!previousProjects || previousProjects.length === 0) return null;

  return (
    <section id="previous-projects" className="py-16 sm:py-20 bg-white border-t border-[#E9EAF2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Premium Section Heading */}
        <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FEFCE8] dark:bg-zinc-900/90 border border-[#FDE047] dark:border-[#FACC15]/25 text-[11px] font-extrabold uppercase tracking-widest text-[#CA8A04] dark:text-[#FACC15] mb-4 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FACC15] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#EAB308] dark:bg-[#FACC15]" />
            </span>
            <span>Live Delivered Showcase</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-[#0f172a] dark:text-white tracking-tight leading-[1.1]">
            Previous Done{' '}
            <span className="heading-gradient-shimmer bg-gradient-to-r from-[#CA8A04] via-[#FACC15] to-[#CA8A04] dark:from-[#FACC15] dark:via-[#FEF08A] dark:to-[#EAB308] bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          {/* Smooth Kinetic Light-Beam Underline */}
          <div className="mt-4 flex items-center justify-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]/60 animate-pulse" />
            <div className="zw-heading-track">
              <div className="zw-heading-beam" />
            </div>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FACC15]/60 animate-pulse" />
          </div>

          <p className="text-sm sm:text-base text-[#475569] dark:text-zinc-400 font-medium mt-4 max-w-2xl mx-auto leading-relaxed">
            Explore live websites and digital platforms engineered &amp; delivered by our core team.
          </p>
        </ScrollReveal>

        {/* Browser Preview Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {previousProjects.map((project, idx) => {
            const normalizedUrl = /^https?:\/\//i.test(project.url)
              ? project.url
              : `https://${project.url}`;
            const domain = getDomainLabel(normalizedUrl);
            const screenshotUrl =
              project.customImage ||
              `https://s0.wp.com/mshots/v1/${encodeURIComponent(normalizedUrl)}?w=1200`;
            const isLiveMode = !!livePreviewIds[project.id];
            const isImageFailed = !!failedImageIds[project.id];

            return (
              <ScrollReveal key={project.id} variant="fade-up" delay={(idx % 3) * 90}>
                <div className="zw-glass-parent h-full">
                  <div className="zw-glass-card p-3.5 flex flex-col justify-between">
                    {/* Glassmorphic Curved Overlay */}
                    <div className="zw-glass-layer" />

                    <div className="zw-glass-body">
                      {/* Browser Preview Frame */}
                      <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#09090B] shadow-xl mb-3.5">
                        {/* Browser Chrome Top Bar */}
                        <div className="px-3 py-1.5 bg-[#09090B] border-b border-white/10 flex items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1 shrink-0">
                            <span className="w-2 h-2 rounded-full bg-rose-400" />
                            <span className="w-2 h-2 rounded-full bg-amber-400" />
                            <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          </div>

                          <div className="flex-1 min-w-0 mx-1">
                            <div className="px-2 py-0.5 rounded-md bg-[#141417] border border-white/10 text-[9.5px] font-mono text-zinc-300 truncate flex items-center gap-1">
                              <Globe className="w-2.5 h-2.5 text-[#FACC15] shrink-0" />
                              <span className="truncate">{domain}</span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setLivePreviewIds((prev) => ({
                                ...prev,
                                [project.id]: !isLiveMode,
                              }))
                            }
                            title={isLiveMode ? 'Switch to Snapshot Preview' : 'Try Live Interactive Embed'}
                            className={`px-1.5 py-0.5 rounded-md text-[9.5px] font-bold border transition-all shrink-0 cursor-pointer flex items-center gap-1 ${
                              isLiveMode
                                ? 'bg-[#FACC15] text-[#09090B] border-[#FACC15]'
                                : 'bg-[#141417] text-[#FACC15] border-white/15 hover:border-[#FACC15]'
                            }`}
                          >
                            <Monitor className="w-2.5 h-2.5" />
                            <span>{isLiveMode ? 'Snapshot' : 'Live'}</span>
                          </button>
                        </div>

                        {/* Website Front-Page Preview */}
                        <div className="relative w-full aspect-[16/9] bg-[#09090B] overflow-hidden">
                          {isLiveMode ? (
                            <iframe
                              src={normalizedUrl}
                              title={`${project.title} Live Preview`}
                              className="w-[200%] h-[200%] origin-top-left scale-50 border-0 bg-white"
                              loading="lazy"
                              sandbox="allow-scripts allow-same-origin allow-popups"
                            />
                          ) : !isImageFailed ? (
                            <img
                              src={screenshotUrl}
                              alt={`${project.title} Front Page`}
                              onError={() =>
                                setFailedImageIds((prev) => ({ ...prev, [project.id]: true }))
                              }
                              className="w-full h-full object-cover object-top transition-transform duration-500"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center space-y-1.5 bg-[#141417]">
                              <div className="w-10 h-10 rounded-xl bg-[#09090B] border border-[#FACC15]/30 flex items-center justify-center text-[#FACC15]">
                                <Globe className="w-5 h-5" />
                              </div>
                              <span className="text-xs font-extrabold text-white">
                                {project.title}
                              </span>
                              <span className="text-[10px] font-mono text-[#FACC15]">{domain}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Details */}
                      <div className="px-1.5 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[9.5px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FACC15]/15 text-[#FACC15] border border-[#FACC15]/30">
                            {project.category || 'Delivered Project'}
                          </span>
                          <span className="text-[9.5px] font-bold text-emerald-400">
                            ● Live Delivered
                          </span>
                        </div>

                        <h3 className="font-black text-[17px] text-white tracking-tight">
                          {project.title}
                        </h3>

                        {project.description && (
                          <p className="text-[11px] text-zinc-300 leading-relaxed line-clamp-2">
                            {project.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* 3D Bottom Action Bar */}
                    <div className="zw-glass-bottom mt-4 pt-3 px-1.5 border-t border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setLivePreviewIds((prev) => ({
                              ...prev,
                              [project.id]: !isLiveMode,
                            }))
                          }
                          title="Toggle Live Interactive Mode"
                          className="zw-glass-social-btn"
                        >
                          <Monitor className="w-3.5 h-3.5" />
                        </button>
                        <a
                          href={normalizedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={domain}
                          className="zw-glass-social-btn"
                        >
                          <Globe className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <a
                        href={normalizedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="zw-glass-view-more"
                      >
                        <span>Visit Site</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
