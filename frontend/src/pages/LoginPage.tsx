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
  X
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
      videoRef.current.play().catch(() => {});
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
    <div className="min-h-screen bg-gradient-to-br from-[#F6F5FF] via-white to-[#DFF7FF]/40 py-6 px-4 sm:px-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Subtle Ambient Background Orbs */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#5665F5]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-[#A78BFA]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Back to Site Button */}
      <div className="w-full max-w-[820px] mb-3.5 relative z-10 flex items-center justify-start">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/95 hover:bg-[#F6F5FF] text-[#172033] hover:text-[#5665F5] text-xs font-bold border border-[#E9EAF2] hover:border-[#5665F5]/40 shadow-xs transition-all group"
        >
          <ArrowLeft className="w-4 h-4 text-[#5665F5] group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Site</span>
        </Link>
      </div>

      {/* Compact Single Unified Login Card */}
      <div className="w-full max-w-[820px] bg-white rounded-3xl shadow-2xl shadow-[#5665F5]/10 border border-[#E9EAF2] overflow-hidden grid grid-cols-1 md:grid-cols-12 relative z-10">
        {/* Left Panel: Zoomed-Out Perfectly Aligned Video in Original Colors */}
        <div className="md:col-span-6 relative min-h-[210px] md:min-h-[440px] bg-[#CC9A74] flex items-center justify-center overflow-hidden">
          <div className="w-full aspect-video relative scale-[1.02]">
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              poster="/videos/login-side-frame.jpg"
              preload="auto"
              className="w-full h-full object-cover object-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]"
            >
              <source src="/videos/login-side.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* Right Panel: Compact Unified Sign In / Create Account Form */}
        <div className="md:col-span-6 p-6 sm:p-7 flex flex-col justify-center">
          {/* Top Mode Tabs */}
          {mode !== 'forgot' && (
            <div className="flex p-1 rounded-xl bg-[#F6F5FF] border border-[#E9EAF2] mb-5">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                  setSuccessMsg('');
                }}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white text-[#5665F5] shadow-xs border border-[#E9EAF2]'
                    : 'text-[#737B91] hover:text-[#172033]'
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
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-white text-[#5665F5] shadow-xs border border-[#E9EAF2]'
                    : 'text-[#737B91] hover:text-[#172033]'
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          {/* Heading */}
          <div className="mb-4">
            <h1 className="text-lg sm:text-xl font-extrabold text-[#172033] tracking-tight">
              {mode === 'login' && 'Sign in to your account'}
              {mode === 'signup' && 'Create a free client account'}
              {mode === 'forgot' && 'Reset your password'}
            </h1>
            <p className="text-[11px] sm:text-xs text-[#737B91] mt-0.5">
              {mode === 'login' && 'Sign in with your Client email or Super Admin / Team Admin credentials.'}
              {mode === 'signup' && 'Create your client account to place orders and track live progress.'}
              {mode === 'forgot' && 'Enter your email address to receive a password recovery link.'}
            </p>
          </div>

          {successMsg && (
            <div className="mb-3.5 p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {error && (
            <div className="mb-3.5 p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-semibold">
              {error}
            </div>
          )}

          {mode === 'forgot' ? (
            resetSent ? (
              <div className="py-7 text-center space-y-3 bg-[#F6F5FF]/50 rounded-2xl border border-[#E9EAF2] p-5">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-base font-extrabold text-[#172033]">Recovery Link Sent!</h3>
                <p className="text-[11px] text-[#737B91]">
                  Instructions sent to <strong className="text-[#172033]">{identifier}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setResetSent(false);
                    setMode('login');
                  }}
                  className="px-5 py-2 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white text-xs font-bold cursor-pointer"
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-[11px] font-bold text-[#172033] mb-1">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#5665F5] hover:bg-[#4351E8] text-white font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Send Recovery Email</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="w-full py-1.5 text-[11px] font-bold text-[#737B91] hover:text-[#5665F5] cursor-pointer"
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
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-[#F6F5FF] border border-[#E9EAF2] hover:border-[#5665F5]/50 shadow-xs transition-all flex items-center justify-center gap-2.5 text-xs font-bold text-[#172033] cursor-pointer"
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
                <div className="border-t border-[#E9EAF2] w-full" />
                <span className="bg-white px-2.5 text-[10px] font-semibold text-[#737B91] uppercase tracking-wider shrink-0">
                  or continue with credentials
                </span>
                <div className="border-t border-[#E9EAF2] w-full" />
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-[11px] font-bold text-[#172033] mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-bold text-[#172033] mb-1">
                    {mode === 'login' ? 'Email or Admin Username *' : 'Email Address *'}
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={mode === 'signup' ? 'email' : 'text'}
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={mode === 'login' ? 'Email, superadmin, or team ID' : 'name@example.com'}
                      className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                  </div>
                </div>

                {mode === 'signup' && (
                  <div>
                    <label className="block text-[11px] font-bold text-[#172033] mb-1">
                      Company / Organization (Optional)
                    </label>
                    <div className="relative">
                      <Building2 className="w-3.5 h-3.5 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Acme Tech Pvt Ltd"
                        className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-[11px] font-bold text-[#172033]">
                      Password *
                    </label>
                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setError('');
                        }}
                        className="text-[10px] font-semibold text-[#5665F5] hover:underline cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-10 py-2 rounded-xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#737B91] hover:text-[#172033] cursor-pointer"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {mode === 'login' && (
                  <label className="flex items-center gap-2 text-[11px] text-[#737B91] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-[#E9EAF2] text-[#5665F5] focus:ring-[#5665F5]"
                    />
                    <span>Keep me signed in on this device</span>
                  </label>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 bg-gradient-to-r from-[#5665F5] to-[#7C66F5] hover:from-[#4351E8] hover:to-[#6D5DF5] text-white font-bold text-xs rounded-xl shadow-lg shadow-[#5665F5]/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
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
                <p className="text-[11px] text-[#737B91]">Continue to NEXTERA Technologies</p>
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
