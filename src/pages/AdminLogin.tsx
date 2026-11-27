'use client';

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  Users,
  CheckCircle2,
  ArrowRight,
  Code2,
  Briefcase
} from 'lucide-react';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { loginAdmin } = useApp();

  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!usernameOrEmail.trim() || !password.trim()) {
      setError('Please enter both your Admin Username / ID and Password.');
      return;
    }

    const result = loginAdmin(usernameOrEmail, password);
    if (result === 'superadmin') {
      navigate('/dashboard/admin');
    } else if (result === 'team') {
      navigate('/dashboard/team');
    } else {
      setError('Invalid Username or Password. Please check your Super Admin or Team Admin credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F5FF] py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl border border-[#E9EAF2] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Unified Super Admin & Team Admin Portal Overview */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#172033] via-[#1E293B] to-[#312E81] p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#5665F5]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#7C66F5]/20 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-2 mb-8 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#5665F5] to-[#7C66F5] flex items-center justify-center text-white shadow-lg">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-base tracking-tight block leading-none">
                  DevSphere
                </span>
                <span className="text-[10px] text-indigo-300 font-semibold uppercase tracking-wider">
                  Unified Admin Portal
                </span>
              </div>
            </Link>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5665F5]/20 text-indigo-200 text-[11px] font-bold uppercase tracking-wider mb-5 border border-[#5665F5]/40">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Single Portal • Super Admin &amp; Team</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug">
              Studio Operations &amp; Team Portal
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">
              One unified portal for the Master Super Admin and Core Team Admins. Sign in with your assigned credentials to access your dedicated dashboard.
            </p>

            <div className="space-y-4 mt-8">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Master Super Admin</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Manage service cards, edit team profiles &amp; GitHub links, upload photos, monitor live users, customize site content, and assign team tasks.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <Users className="w-4 h-4 text-[#A78BFA]" />
                  <span>Core Team Member Admins</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  View Super Admin assigned tasks, submit deliverables, track client orders, and update your public team profile.
                </p>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-8 mt-6 border-t border-white/10 flex items-center gap-2 text-[11px] text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Role-Based Encrypted Session • Automatic Workspace Routing</span>
          </div>
        </div>

        {/* Right Side: Clean Login Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between bg-white">
          <div className="my-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#5665F5] block mb-1">
                  Authorized Access Only
                </span>
                <h2 className="text-2xl font-extrabold text-[#172033]">
                  Sign In to Admin Portal
                </h2>
                <p className="text-xs text-[#737B91] mt-1">
                  Enter your Super Admin ID or Team Member Username &amp; Password
                </p>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-[#F6F5FF] text-[#5665F5] flex items-center justify-center border border-[#E9EAF2]">
                <KeyRound className="w-6 h-6" />
              </div>
            </div>

            {error && (
              <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold flex items-center gap-2">
                <Lock className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5 uppercase tracking-wider">
                  Username / Admin ID or Email *
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#737B91] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    value={usernameOrEmail}
                    onChange={(e) => setUsernameOrEmail(e.target.value)}
                    placeholder="e.g. superadmin or darshan"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F6F5FF]/50 border border-[#E9EAF2] text-xs sm:text-sm font-semibold text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5] focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5 uppercase tracking-wider">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#737B91] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-11 pr-11 py-3 rounded-2xl bg-[#F6F5FF]/50 border border-[#E9EAF2] text-xs sm:text-sm font-semibold text-[#172033] placeholder:text-[#737B91] focus:outline-none focus:ring-2 focus:ring-[#5665F5] focus:bg-white transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#737B91] hover:text-[#172033] cursor-pointer p-1"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-[#5665F5] to-[#7C66F5] hover:from-[#4351E8] hover:to-[#6D55F0] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-lg shadow-[#5665F5]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-7 p-4 rounded-2xl bg-[#F6F5FF] border border-[#E9EAF2] flex items-start gap-3">
              <Briefcase className="w-4 h-4 text-[#5665F5] mt-0.5 shrink-0" />
              <div className="text-[11px] text-[#737B91] leading-relaxed">
                <strong className="text-[#172033] block mb-0.5">Automatic Role Routing:</strong>
                Entering the <strong>Master Super Admin</strong> credentials opens the full Super Admin Command Center. Entering any <strong>Team Member</strong> username &amp; password opens their dedicated Team Admin Workspace.
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between text-xs text-[#737B91] pt-5 border-t border-[#E9EAF2]">
            <Link to="/login" className="text-[#5665F5] font-semibold hover:underline">
              ← Client Sign In
            </Link>
            <Link to="/" className="text-[#172033] font-semibold hover:underline">
              Back to Website Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
