'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  Code2,
  Bell,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  LayoutDashboard,
  Search,
  PlusCircle,
  LogOut,
  CreditCard,
  MessageSquare,
  Sun,
  Moon
} from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    currentUser,
    siteContent,
    notifications,
    unreadNotificationsCount,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    openAuthModal,
    logoutUser,
    theme,
    toggleTheme
  } = useApp();

  const isLoggedIn = Boolean(currentUser?.id) && currentUser.id !== 'guest-client';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/categories' },
    { label: 'Place Project', href: '/projects/new' },
    { label: 'How It Works', href: '/#how-it-works' },
  ];

  const getDashboardHref = () => {
    if (currentUser.role === 'client') return '/dashboard/client';
    if (currentUser.teamMemberId) return '/dashboard/team';
    if (currentUser.isSuperAdmin || currentUser.role === 'admin') return '/dashboard/admin';
    return '/dashboard/client';
  };

  return (
    <nav className="w-full bg-white/85 dark:bg-[#09090B]/90 backdrop-blur-xl border-b border-[#E9EAF2] dark:border-zinc-800 shadow-[0_6px_30px_rgba(234,179,8,0.08)] transition-all relative z-40">
      {/* Subtle Top Gradient Accent Line */}
      <div className="h-[2.5px] w-full bg-gradient-to-r from-[#CA8A04] via-[#FACC15] to-[#EAB308]" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-[68px] gap-2 sm:gap-4">
          
          {/* 1. Brand Logo */}
          <Link href="/" className="flex items-center shrink-0 whitespace-nowrap group">
            <img
              src="/zerowatts-logo.jpg"
              alt={siteContent?.studioName || 'ZeroWatts'}
              className="h-9 sm:h-11 w-auto object-contain rounded-xl bg-black p-0.5 shadow-md shadow-black/20 group-hover:scale-[1.02] transition-transform duration-300"
            />
          </Link>

          {/* 2. Centered Pill Navigation Dock (xl and up) */}
          <div className="hidden xl:flex items-center gap-1 bg-[#F6F5FF]/90 border border-[#E9EAF2] p-1 rounded-2xl shadow-inner shrink-0">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-[#5665F5] shadow-xs ring-1 ring-[#5665F5]/15'
                      : 'text-[#475569] hover:text-[#5665F5] hover:bg-white/60'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* 3. Right Action Area */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap">
            {/* Light (Yellow & White) / Dark (Black & Yellow) Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to Light Mode (Yellow & White)' : 'Switch to Dark Mode (Black & Yellow)'}
              aria-label="Toggle Light/Dark Theme"
              className="w-9 h-9 rounded-xl border border-[#E9EAF2] dark:border-zinc-800 bg-white/90 dark:bg-zinc-900 hover:border-yellow-500 text-amber-600 dark:text-yellow-400 flex items-center justify-center transition-all cursor-pointer shadow-2xs"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            
            {/* Notifications Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setUserDropdownOpen(false);
                }}
                className="w-9 h-9 rounded-xl border border-[#E9EAF2] hover:border-[#5665F5]/40 text-[#737B91] hover:text-[#172033] hover:bg-[#F6F5FF] flex items-center justify-center relative transition-all cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#5665F5] text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
                    {unreadNotificationsCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-[#E9EAF2] p-4 z-50 animate-fade-in">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E9EAF2]">
                    <div className="font-bold text-xs text-[#172033]">
                      Notifications ({unreadNotificationsCount})
                    </div>
                    {unreadNotificationsCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-[11px] text-[#5665F5] hover:underline font-medium"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-[#E9EAF2] mt-2">
                    {notifications.length === 0 ? (
                      <div className="py-6 text-center text-xs text-[#737B91]">
                        No notifications right now
                      </div>
                    ) : (
                      notifications.slice(0, 5).map((n) => (
                        <div
                          key={n.id}
                          onClick={() => {
                            markNotificationAsRead(n.id);
                            setNotificationsOpen(false);
                          }}
                          className={`py-3 px-2 rounded-xl cursor-pointer hover:bg-[#F6F5FF] transition-colors ${
                            !n.read ? 'bg-[#F6F5FF]/50' : ''
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <div className="w-2 h-2 rounded-full mt-1.5 bg-[#5665F5] shrink-0" />
                            <div className="flex-1">
                              <p className="text-xs font-semibold text-[#172033]">{n.title}</p>
                              <p className="text-[11px] text-[#737B91] mt-0.5 line-clamp-2">{n.message}</p>
                              <span className="text-[10px] text-[#A78BFA] font-medium mt-1 block">
                                {n.createdAt}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Context Action: Post Project or Find Project */}
            {currentUser.role === 'client' ? (
              <Link
                href="/projects/new"
                className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F6F5FF] hover:bg-[#EDE9FE] text-[#5665F5] text-xs font-bold border border-[#5665F5]/20 transition-all shadow-xs shrink-0"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Post a Project</span>
              </Link>
            ) : (
              <Link
                href="/projects"
                className="hidden 2xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F6F5FF] hover:bg-[#EDE9FE] text-[#5665F5] text-xs font-bold border border-[#5665F5]/20 transition-all shadow-xs shrink-0"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Find Projects</span>
              </Link>
            )}

            {/* User Profile Pill & Dropdown (Only when actually signed in — never show Guest Client) */}
            {isLoggedIn ? (
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setUserDropdownOpen(!userDropdownOpen);
                    setNotificationsOpen(false);
                  }}
                  className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-xl bg-white dark:bg-zinc-900 hover:bg-[#FEFCE8] dark:hover:bg-zinc-800 border border-[#E9EAF2] dark:border-zinc-800 transition-all cursor-pointer"
                >
                  <div className="relative w-7 h-7 rounded-lg overflow-hidden bg-gradient-to-br from-[#FACC15] to-[#EAB308] shrink-0 ring-1 ring-yellow-500/40 flex items-center justify-center text-[#09090B] text-[11px] font-black">
                    {currentUser.avatar ? (
                      <Image
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        width={28}
                        height={28}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                    ) : (
                      <span>{(currentUser.name || 'U').charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <div className="hidden sm:flex flex-col text-left leading-none">
                    <span className="text-xs font-bold text-[#172033] truncate max-w-[100px]">
                      {currentUser.name}
                    </span>
                    <span className="text-[9px] font-bold text-[#5665F5] uppercase tracking-wider mt-0.5">
                      {currentUser.role}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#737B91]" />
                </button>

                {/* User Dropdown */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#E9EAF2] p-2 z-50 animate-fade-in">
                    <div className="p-3 bg-[#F6F5FF] rounded-xl mb-2">
                      <div className="font-bold text-xs text-[#172033]">{currentUser.name}</div>
                      <div className="text-[11px] text-[#737B91] truncate">{currentUser.email}</div>
                      <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#5665F5] text-white uppercase tracking-wider">
                        {currentUser.role} Account
                      </span>
                    </div>

                    <div className="space-y-1">
                      <Link
                        href={getDashboardHref()}
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[#172033] hover:bg-[#F6F5FF] hover:text-[#5665F5] rounded-xl transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-[#5665F5]" />
                        <span>{currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)} Dashboard</span>
                      </Link>

                      <Link
                        href="/dashboard/messages"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[#172033] hover:bg-[#F6F5FF] hover:text-[#5665F5] rounded-xl transition-colors"
                      >
                        <MessageSquare className="w-4 h-4 text-[#CA8A04] dark:text-[#FACC15]" />
                        <span>Messages & Chat</span>
                      </Link>
                    </div>

                    <div className="pt-2 mt-2 border-t border-[#E9EAF2] flex flex-col gap-1">
                      <Link
                        href="/login"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-[#5665F5] hover:bg-[#F6F5FF] rounded-xl w-full text-left transition-colors"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Switch Account</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logoutUser();
                          router.push('/login');
                        }}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl w-full text-left transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Full Page Sign In & Get Started Buttons */}
                <Link
                  href="/login"
                  className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl border border-[#E9EAF2] bg-white/80 hover:border-[#5665F5]/50 hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] text-xs font-bold transition-all shadow-2xs shrink-0"
                >
                  Sign In
                </Link>

                <Link
                  href="/signup"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#CA8A04] hover:opacity-95 text-[#09090B] text-xs font-extrabold shadow-md shadow-yellow-500/25 hover:shadow-lg hover:-translate-y-0.5 transition-all shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Get Started</span>
                </Link>
              </>
            )}

            {/* Hamburger button for screens under xl */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl text-[#172033] hover:bg-[#F6F5FF] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-[#E9EAF2] px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-xs font-semibold text-[#172033] hover:bg-[#F6F5FF] hover:text-[#5665F5]"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-[#E9EAF2] space-y-2">
            {isLoggedIn ? (
              <>
                <Link
                  href={getDashboardHref()}
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#F6F5FF] text-[#5665F5] text-xs font-bold border border-[#5665F5]/20"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Go to {currentUser.role.toUpperCase()} Dashboard</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logoutUser();
                    router.push('/login');
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold border border-rose-200 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#E9EAF2] bg-white text-[#172033] text-xs font-bold"
                >
                  <span>Sign In</span>
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#5665F5] text-white text-xs font-bold shadow-md"
                >
                  <span>Create Account / Get Started</span>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
