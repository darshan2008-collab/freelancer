'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/types';
import { X, Code2, Briefcase, Mail, Lock, User, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export default function AuthModal() {
  const {
    isAuthModalOpen,
    authModalMode,
    openAuthModal,
    closeAuthModal,
    loginUser,
    signupUser
  } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('freelancer');
  const [techStack, setTechStack] = useState('Next.js, Python, TypeScript');
  const [hourlyRate, setHourlyRate] = useState(85);
  const [companyName, setCompanyName] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [error, setError] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (authModalMode === 'login') {
      if (!email) {
        setError('Please enter your email address');
        return;
      }
      const success = loginUser(email);
      if (!success) {
        setError('Could not find account. Try quick demo login below!');
      }
    } else if (authModalMode === 'signup') {
      if (!name || !email) {
        setError('Please fill in your name and email');
        return;
      }
      signupUser({
        name,
        email,
        role,
        skills: techStack.split(',').map(s => s.trim()).filter(Boolean),
        hourlyRate: role === 'freelancer' ? hourlyRate : undefined,
        company: role === 'client' ? companyName || 'Tech Startup' : undefined,
      });
    } else if (authModalMode === 'forgot') {
      if (!email) {
        setError('Please enter your email address');
        return;
      }
      setResetSent(true);
    }
  };

  const handleQuickDemoLogin = (demoRole: UserRole) => {
    if (demoRole === 'client') {
      loginUser('sarah.jenkins@finedge.tech', 'client');
    } else if (demoRole === 'freelancer') {
      loginUser('alex.rivera@devsphere.io', 'freelancer');
    } else {
      loginUser('admin@devsphere.io', 'admin');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#172033]/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#E9EAF2] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-[#5665F5] via-[#7C66F5] to-[#A78BFA] p-6 text-white relative">
          <button
            onClick={closeAuthModal}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-white text-[#5665F5] flex items-center justify-center shadow-md font-bold text-lg">
              D
            </div>
            <span className="font-bold tracking-tight text-xl">DevSphere</span>
          </div>

          <h3 className="text-xl font-bold">
            {authModalMode === 'login' && 'Welcome Back to DevSphere'}
            {authModalMode === 'signup' && 'Create Your Developer Account'}
            {authModalMode === 'forgot' && 'Reset Your Password'}
          </h3>
          <p className="text-white/80 text-xs mt-1">
            {authModalMode === 'login' && 'Access top software projects and manage your client engagements.'}
            {authModalMode === 'signup' && 'Join the premier software development marketplace.'}
            {authModalMode === 'forgot' && 'Enter your email to receive recovery instructions.'}
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-xs font-medium">
              {error}
            </div>
          )}

          {resetSent ? (
            <div className="text-center py-6">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-[#172033]">Reset Link Sent!</h4>
              <p className="text-xs text-[#737B91] mt-1 max-w-xs mx-auto">
                We sent a secure password reset link to <strong className="text-[#172033]">{email}</strong>. Check your inbox and spam folder.
              </p>
              <button
                onClick={() => {
                  setResetSent(false);
                  openAuthModal('login');
                }}
                className="mt-5 px-5 py-2.5 bg-[#5665F5] text-white rounded-xl text-xs font-semibold hover:bg-[#4351E8] transition-all"
              >
                Back to Sign In
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role selection for signup */}
              {authModalMode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-2">
                    I want to join as:
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setRole('freelancer')}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        role === 'freelancer'
                          ? 'border-[#5665F5] bg-[#F6F5FF] ring-2 ring-[#5665F5]/30'
                          : 'border-[#E9EAF2] hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-[#5665F5]/10 text-[#5665F5] flex items-center justify-center mb-2">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div className="font-semibold text-xs text-[#172033]">Freelancer</div>
                      <div className="text-[11px] text-[#737B91] mt-0.5">I want to code & build projects</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole('client')}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        role === 'client'
                          ? 'border-[#5665F5] bg-[#F6F5FF] ring-2 ring-[#5665F5]/30'
                          : 'border-[#E9EAF2] hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-xl bg-[#A78BFA]/10 text-[#7C66F5] flex items-center justify-center mb-2">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div className="font-semibold text-xs text-[#172033]">Client</div>
                      <div className="text-[11px] text-[#737B91] mt-0.5">I want to place a project idea</div>
                    </button>
                  </div>
                </div>
              )}

              {/* Name field for signup */}
              {authModalMode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Miller"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5] bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Email field */}
              <div>
                <label className="block text-xs font-semibold text-[#172033] mb-1">Work Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5] bg-white"
                  />
                </div>
              </div>

              {/* Password field */}
              {authModalMode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-[#172033]">Password</label>
                    {authModalMode === 'login' && (
                      <button
                        type="button"
                        onClick={() => openAuthModal('forgot')}
                        className="text-[11px] text-[#5665F5] hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5] bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Extra freelancer details */}
              {authModalMode === 'signup' && role === 'freelancer' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">Primary Skills</label>
                    <input
                      type="text"
                      placeholder="React, Next.js, Python"
                      value={techStack}
                      onChange={(e) => setTechStack(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#172033] mb-1">Hourly Rate ($/hr)</label>
                    <input
                      type="number"
                      min={20}
                      max={300}
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5] bg-white"
                    />
                  </div>
                </div>
              )}

              {/* Extra client details */}
              {authModalMode === 'signup' && role === 'client' && (
                <div>
                  <label className="block text-xs font-semibold text-[#172033] mb-1">Company / Organization</label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Health Systems"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5] bg-white"
                  />
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3 bg-[#5665F5] hover:bg-[#4351E8] text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-[#5665F5]/25 transition-all cursor-pointer"
              >
                <span>
                  {authModalMode === 'login' && 'Sign In to Account'}
                  {authModalMode === 'signup' && `Create ${role === 'freelancer' ? 'Freelancer' : 'Client'} Account`}
                  {authModalMode === 'forgot' && 'Send Password Reset Link'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* Quick Demo Logins for instant evaluation */}
          <div className="mt-6 pt-5 border-t border-[#E9EAF2]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#737B91] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#5665F5]" /> One-Click Demo Sign In:
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('client')}
                className="py-2 px-2.5 rounded-xl border border-[#E9EAF2] hover:border-[#5665F5] hover:bg-[#F6F5FF] text-[11px] font-medium text-[#172033] transition-all text-center"
              >
                <div className="font-semibold text-[#5665F5]">Sarah (Client)</div>
                <div className="text-[10px] text-[#737B91]">VP Engineering</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemoLogin('freelancer')}
                className="py-2 px-2.5 rounded-xl border border-[#E9EAF2] hover:border-[#5665F5] hover:bg-[#F6F5FF] text-[11px] font-medium text-[#172033] transition-all text-center"
              >
                <div className="font-semibold text-[#5665F5]">Alex (Freelancer)</div>
                <div className="text-[10px] text-[#737B91]">Lead AI/Full Stack</div>
              </button>

              <button
                type="button"
                onClick={() => handleQuickDemoLogin('admin')}
                className="py-2 px-2.5 rounded-xl border border-[#E9EAF2] hover:border-[#5665F5] hover:bg-[#F6F5FF] text-[11px] font-medium text-[#172033] transition-all text-center"
              >
                <div className="font-semibold text-[#5665F5]">Marcus (Admin)</div>
                <div className="text-[10px] text-[#737B91]">Ops Director</div>
              </button>
            </div>
          </div>

          {/* Toggle between login / signup */}
          <div className="mt-5 text-center text-xs text-[#737B91]">
            {authModalMode === 'login' ? (
              <p>
                Don&apos;t have an account yet?{' '}
                <button
                  type="button"
                  onClick={() => openAuthModal('signup')}
                  className="text-[#5665F5] font-semibold hover:underline"
                >
                  Sign up free
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => openAuthModal('login')}
                  className="text-[#5665F5] font-semibold hover:underline"
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
