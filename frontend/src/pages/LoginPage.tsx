'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  Eye,
  EyeOff,
  Building2,
  X,
  Sun,
  Moon,
  Zap
} from 'lucide-react';

interface LoginPageProps {
  initialMode?: 'login' | 'signup';
}

export default function LoginPage({ initialMode = 'login' }: LoginPageProps) {
  const navigate = useNavigate();
  const {
    loginUser,
    signupUser,
    users,
    registerClientAccount,
    loginWithGoogleProfile,
    authenticateUnifiedLogin,
    theme,
    toggleTheme,
  } = useApp();

  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);

  // Form Fields
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [company, setCompany] = useState('');

  // Feedback States
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Google Sign-In Modal State
  const [isGoogleModalOpen, setIsGoogleModalOpen] = useState(false);
  const [googleEmail, setGoogleEmail] = useState('');
  const [googleName, setGoogleName] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      videoRef.current.play().catch(() => { });
    }
  }, []);

  useEffect(() => {
    setMode(initialMode);
    setError('');
    setSuccessMsg('');
    setResetSent(false);
  }, [initialMode]);

  // Handle Google OAuth Callback (?google_auth=..., ?google_error=..., or #access_token=...)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const googleAuth = params.get('google_auth');
    const googleErr = params.get('google_error');

    if (googleErr) {
      setError(googleErr);
      window.history.replaceState({}, '', '/login');
      return;
    }

    if (googleAuth) {
      try {
        const base64 = googleAuth.replace(/-/g, '+').replace(/_/g, '/');
        const json = decodeURIComponent(
          atob(base64)
            .split('')
            .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join('')
        );
        const profile = JSON.parse(json);
        if (profile?.email) {
          loginWithGoogleProfile(profile);
          setSuccessMsg(`Signed in with Google as ${profile.name || profile.email}!`);
          window.history.replaceState({}, '', '/login');
          setTimeout(() => navigate('/dashboard/client'), 400);
        }
      } catch {
        setError('Unable to complete Google sign-in. Please try again.');
        window.history.replaceState({}, '', '/login');
      }
      return;
    }

    // Handle Implicit Token flow (#access_token=...) when server has no GOOGLE_CLIENT_SECRET env
    if (window.location.hash && window.location.hash.includes('access_token=')) {
      const hashParams = new URLSearchParams(window.location.hash.substring(1));
      const accessToken = hashParams.get('access_token');
      if (accessToken) {
        fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
          headers: { Authorization: `Bearer ${accessToken}` },
        })
          .then((r) => r.json())
          .then((googleUser) => {
            if (googleUser?.email) {
              loginWithGoogleProfile({
                name: googleUser.name || googleUser.email.split('@')[0],
                email: googleUser.email,
                avatar: googleUser.picture || '',
              });
              setSuccessMsg(`Signed in with Google as ${googleUser.name || googleUser.email}!`);
              window.history.replaceState({}, '', '/login');
              setTimeout(() => navigate('/dashboard/client'), 400);
            } else {
              setError('Unable to read Google profile. Please try again.');
              window.history.replaceState({}, '', '/login');
            }
          })
          .catch(() => {
            setError('Google sign-in failed. Please try again.');
            window.history.replaceState({}, '', '/login');
          });
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (mode === 'login') {
      if (!identifier.trim() || !password.trim()) {
        setError('Please enter your Email / Username and Password.');
        return;
      }

      const result = authenticateUnifiedLogin(identifier, password);
      if (result === 'superadmin') {
        navigate('/dashboard/admin');
      } else if (result === 'team') {
        navigate('/dashboard/team');
      } else if (result === 'client') {
        navigate('/dashboard/client');
      } else if (result === 'wrong_password') {
        setError('Incorrect password. Please check your password and try again.');
      } else {
        setError('Account not found. Please switch to "Create Account" to sign up first.');
      }
    } else if (mode === 'signup') {
      if (!name.trim() || !identifier.trim() || !password.trim()) {
        setError('Please fill in your name, email address, and password.');
        return;
      }
      if (!identifier.includes('@')) {
        setError('Please enter a valid email address to create a client account.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }

      const res = registerClientAccount(name, identifier, password, company);
      if (!res.success) {
        setError(res.error || 'Could not create account.');
        return;
      }

      setMode('login');
      setPassword('');
      setSuccessMsg('Account created! Enter your password below and click Sign In to open your dashboard.');
    } else if (mode === 'forgot') {
      if (!identifier.trim()) {
        setError('Please enter your registered email address.');
        return;
      }
      setResetSent(true);
    }
  };

  const handleGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!googleEmail.trim()) return;
    setGoogleLoading(true);

    setTimeout(() => {
      const displayName =
        googleName.trim() ||
        googleEmail
          .split('@')[0]
          .replace(/[._]/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());

      const existing = users.find((u) => u.email.toLowerCase() === googleEmail.trim().toLowerCase());
      if (existing) {
        loginUser(existing.email, existing.role);
        setGoogleLoading(false);
        setIsGoogleModalOpen(false);
        if (existing.isSuperAdmin) navigate('/dashboard/admin');
        else if (existing.teamMemberId) navigate('/dashboard/team');
        else navigate('/dashboard/client');
      } else {
        signupUser({
          name: displayName,
          email: googleEmail.trim(),
          role: 'client',
          company: 'Verified Google Client',
        });
        setGoogleLoading(false);
        setIsGoogleModalOpen(false);
        navigate('/dashboard/client');
      }
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FEFCE8] via-white to-[#FEF08A]/70 dark:from-[#060608] dark:via-[#09090C] dark:to-[#110F06] py-6 px-4 sm:px-6 flex flex-col items-center justify-center relative overflow-hidden transition-colors">
      {/* Live Running Shadow-Video Ambient Theme Layers */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="zw-login-aurora-1 absolute -top-32 -left-24 w-[460px] h-[460px] rounded-full bg-yellow-400/25 dark:bg-[#FACC15]/[0.14] blur-[110px]" />
        <div className="zw-login-aurora-2 absolute -bottom-36 -right-24 w-[500px] h-[500px] rounded-full bg-amber-400/25 dark:bg-[#EAB308]/[0.12] blur-[120px]" />
        <div className="zw-login-beam absolute -top-1/2 left-0 w-[42%] h-[200%] bg-gradient-to-r from-transparent via-yellow-300/20 dark:via-[#FACC15]/[0.07] to-transparent blur-2xl" />
      </div>

      {/* Top Bar: Back to Site & Theme Toggle */}
      <div className="w-full max-w-[840px] mb-3.5 relative z-10 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/95 dark:bg-[#111114] hover:bg-[#FEFCE8] dark:hover:bg-zinc-800 text-[#172033] dark:text-zinc-200 hover:text-[#CA8A04] dark:hover:text-[#FACC15] text-xs font-bold border border-[#E9EAF2] dark:border-white/[0.1] hover:border-yellow-500/40 shadow-xs transition-all group"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#CA8A04] dark:text-[#FACC15] group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Site</span>
        </Link>

        <div className="flex items-center gap-2.5">
          <Link to="/" className="inline-flex items-center">
            <img
              src="/zerowatts-logo.jpg"
              alt="ZeroWatts"
              className="h-9 sm:h-10 w-auto object-contain rounded-xl bg-black p-0.5"
            />
          </Link>
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode (Yellow & White)' : 'Switch to Dark Mode (Black & Yellow)'}
            className="w-9 h-9 rounded-xl bg-white/95 dark:bg-[#111114] border border-[#E9EAF2] dark:border-white/[0.1] hover:border-yellow-500 text-amber-600 dark:text-yellow-400 flex items-center justify-center shadow-xs transition-all cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Compact Single Unified Login Card */}
      <div className="w-full max-w-[840px] bg-white dark:bg-[#0D0D10] rounded-[28px] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.45)] dark:shadow-[0_32px_100px_-15px_rgba(250,204,21,0.12)] border border-[#E9EAF2] dark:border-white/[0.08] overflow-hidden grid grid-cols-1 md:grid-cols-12 relative z-10 backdrop-blur-xl">
        {/* Left Panel: ZeroWatts Ultra-Realistic 3D Bulb Energy Animation */}
        <div className="md:col-span-6 relative min-h-[260px] sm:min-h-[320px] md:min-h-[500px] bg-[#070709] flex items-center justify-center overflow-hidden border-b md:border-b-0 md:border-r border-[#E9EAF2] dark:border-white/[0.06]">
          <iframe
            src="/zerowatts-signin-3d-animation.html"
            title="ZeroWatts 3D Energy Animation"
            className="w-full h-full min-h-[260px] sm:min-h-[320px] md:min-h-[500px] border-0 bg-[#070709]"
          />

          {/* Top-Left Portal Pill Badge */}
          <div className="absolute top-4 left-4 pointer-events-none z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#FACC15]/30 text-[10px] font-extrabold tracking-widest uppercase text-[#FACC15] shadow-lg shadow-black/40">
              <Zap className="w-3 h-3 fill-[#FACC15]" />
              <span>ZEROWATTS. PORTAL</span>
            </span>
          </div>

          {/* Bottom Gradient & Copy Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/95 via-black/60 to-transparent pointer-events-none z-10">
            <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
              Power up your next build<span className="text-[#FACC15]">.</span>
            </h2>
            <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 leading-relaxed">
              Track hardware, software &amp; 4K video editing milestones in real time.
            </p>
          </div>
        </div>

        {/* Right Panel: Compact Unified Sign In / Create Account Form */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-center bg-white dark:bg-gradient-to-b dark:from-[#121216] dark:to-[#0C0C0F]">
          {/* Top Mode Tabs */}
          {mode !== 'forgot' && (
            <div className="flex p-1 rounded-2xl bg-[#FEFCE8] dark:bg-[#09090B] border border-[#E9EAF2] dark:border-white/[0.07] mb-5 shadow-inner">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                  setSuccessMsg('');
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mode === 'login'
                    ? 'bg-[#FACC15] text-[#09090B] shadow-md shadow-yellow-500/20'
                    : 'text-[#737B91] dark:text-zinc-400 hover:text-[#172033] dark:hover:text-white'
                  }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError('');
                  setSuccessMsg('');
                }}
                className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${mode === 'signup'
                    ? 'bg-[#FACC15] text-[#09090B] shadow-md shadow-yellow-500/20'
                    : 'text-[#737B91] dark:text-zinc-400 hover:text-[#172033] dark:hover:text-white'
                  }`}
              >
                Create Account
              </button>
            </div>
          )}

          {/* Heading */}
          <div className="mb-4">
            <h1 className="text-xl sm:text-[22px] font-extrabold text-[#172033] dark:text-white tracking-tight">
              {mode === 'login' && 'Sign in to ZeroWatts'}
              {mode === 'signup' && 'Create a free client account'}
              {mode === 'forgot' && 'Reset your password'}
            </h1>
            <p className="text-[11px] sm:text-xs text-[#737B91] dark:text-zinc-400 mt-1 leading-relaxed">
              {mode === 'login' && 'Sign in with your Client email or Super Admin / Team Admin credentials.'}
              {mode === 'signup' && 'Create your client account to place orders and track live progress.'}
              {mode === 'forgot' && 'Enter your email address to receive a password recovery link.'}
            </p>
          </div>

          {successMsg && (
            <div className="mb-3.5 p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/50 text-emerald-800 dark:text-emerald-300 text-[11px] font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {error && (
            <div className="mb-3.5 p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 text-rose-700 dark:text-rose-300 text-[11px] font-semibold">
              {error}
            </div>
          )}

          {mode === 'forgot' ? (
            resetSent ? (
              <div className="py-7 text-center space-y-3 bg-[#FEFCE8]/60 dark:bg-zinc-900/60 rounded-2xl border border-[#E9EAF2] dark:border-white/[0.08] p-5">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-[#172033] dark:text-white">Recovery Link Sent!</h3>
                <p className="text-[11px] text-[#737B91] dark:text-zinc-400">
                  Instructions sent to <strong className="text-[#172033] dark:text-white">{identifier}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setResetSent(false);
                    setMode('login');
                  }}
                  className="px-5 py-2 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] text-xs font-extrabold cursor-pointer"
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-[#172033] dark:text-zinc-200 mb-1.5">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[#737B91] dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E9EAF2] dark:border-white/[0.08] text-xs text-[#172033] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/40 focus:border-[#FACC15] transition-all"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#EAB308] text-[#09090B] font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-yellow-500/20"
                >
                  <span>Send Recovery Email</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="w-full py-1.5 text-[11px] font-bold text-[#737B91] dark:text-zinc-400 hover:text-[#CA8A04] dark:hover:text-[#FACC15] cursor-pointer"
                >
                  ← Return to Sign In
                </button>
              </form>
            )
          ) : (
            <>
              {/* Continue with Google (Real OAuth 2.0) */}
              <button
                type="button"
                onClick={() => {
                  window.location.href = '/api/auth/google';
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white dark:bg-[#09090B] hover:bg-[#FEFCE8] dark:hover:bg-zinc-900 border border-[#E9EAF2] dark:border-white/[0.1] hover:border-[#FACC15]/60 shadow-xs transition-all flex items-center justify-center gap-2.5 text-xs font-bold text-[#172033] dark:text-white cursor-pointer"
              >
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <span>Continue with Google</span>
              </button>

              {/* Divider */}
              <div className="relative my-4 flex items-center justify-center">
                <div className="border-t border-[#E9EAF2] dark:border-white/[0.08] w-full" />
                <span className="bg-white dark:bg-[#0F0F13] px-3 text-[10px] font-bold text-[#737B91] dark:text-zinc-500 uppercase tracking-wider shrink-0">
                  or continue with credentials
                </span>
                <div className="border-t border-[#E9EAF2] dark:border-white/[0.08] w-full" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-[11px] font-bold text-[#172033] dark:text-zinc-200 mb-1.5">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-[#737B91] dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E9EAF2] dark:border-white/[0.08] text-xs text-[#172033] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/40 focus:border-[#FACC15] transition-all"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-[#172033] dark:text-zinc-200 mb-1.5">
                    {mode === 'login' ? 'Email or Admin Username *' : 'Email Address *'}
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[#737B91] dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={mode === 'signup' ? 'email' : 'text'}
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={mode === 'login' ? 'Email, superadmin, or team ID' : 'name@example.com'}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E9EAF2] dark:border-white/[0.08] text-xs text-[#172033] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/40 focus:border-[#FACC15] transition-all"
                    />
                  </div>
                </div>

                {mode === 'signup' && (
                  <div>
                    <label className="block text-[11px] font-bold text-[#172033] dark:text-zinc-200 mb-1.5">
                      Company / Organization (Optional)
                    </label>
                    <div className="relative">
                      <Building2 className="w-3.5 h-3.5 text-[#737B91] dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Acme Tech Pvt Ltd"
                        className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E9EAF2] dark:border-white/[0.08] text-xs text-[#172033] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/40 focus:border-[#FACC15] transition-all"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-[11px] font-bold text-[#172033] dark:text-zinc-200">
                      Password *
                    </label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setError('');
                        }}
                        className="text-[10px] font-bold text-[#CA8A04] dark:text-[#FACC15] hover:underline cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 text-[#737B91] dark:text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-[#09090B] border border-[#E9EAF2] dark:border-white/[0.08] text-xs text-[#172033] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FACC15]/40 focus:border-[#FACC15] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737B91] dark:text-zinc-500 hover:text-[#172033] dark:hover:text-white cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {mode === 'login' && (
                  <label className="flex items-center gap-2 text-[11px] text-[#737B91] dark:text-zinc-400 cursor-pointer select-none pt-0.5">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-3.5 h-3.5 rounded border-[#E9EAF2] dark:border-zinc-700 accent-[#EAB308] dark:accent-[#FACC15]"
                    />
                    <span>Keep me signed in on this device</span>
                  </label>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-[#FACC15] via-[#EAB308] to-[#FACC15] hover:brightness-105 active:scale-[0.99] text-[#09090B] font-extrabold text-xs rounded-xl shadow-[0_8px_28px_-4px_rgba(250,204,21,0.45)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{mode === 'login' ? 'Sign In' : 'Create Free Account'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>

      {/* Google OAuth Interactive Modal */}
      {isGoogleModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-[#E9EAF2] relative">
            <button
              type="button"
              onClick={() => setIsGoogleModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl text-[#737B91] hover:text-[#172033] hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#F6F5FF] border border-[#E9EAF2] flex items-center justify-center">
                <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#172033]">Sign in with Google</h3>
                <p className="text-[11px] text-[#737B91]">Continue to ZeroWatts</p>
              </div>
            </div>

            <form onSubmit={handleGoogleSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-[#172033] mb-1">Google Email *</label>
                <input
                  type="email"
                  required
                  placeholder="yourname@gmail.com"
                  value={googleEmail}
                  onChange={(e) => setGoogleEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#172033] mb-1">Display Name (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Karthik Raja"
                  value={googleName}
                  onChange={(e) => setGoogleName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                />
              </div>

              <button
                type="submit"
                disabled={googleLoading}
                className="w-full py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white font-bold text-xs shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {googleLoading ? (
                  <span>Signing in...</span>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Continue with Google</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
