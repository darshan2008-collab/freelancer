'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import {
  Briefcase,
  Lock,
  Mail,
  ArrowRight
} from 'lucide-react';

export default function ClientLoginPage() {
  const navigate = useNavigate();
  const { loginClient } = useApp();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.defaultMuted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const [email, setEmail] = useState('sarah.jenkins@finedge.tech');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your client account email');
      return;
    }
    const success = loginClient(email, password);
    if (success) {
      navigate('/dashboard/client');
    } else {
      setError('Invalid client credentials');
    }
  };

  const handleQuickLogin = (clientEmail: string) => {
    loginClient(clientEmail);
    navigate('/dashboard/client');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F6F5FF] via-white to-[#DFF7FF]/30 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl border border-[#E9EAF2] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Clean Full-Bleed Video Only (Original Colors, Zero Overlay/Text) */}
        <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[540px] bg-[#C99D78] overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            poster="/videos/login-side-frame.jpg"
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover object-center"
          >
            <source src="/videos/login-side.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Right Side: Client Login Form */}
        <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-[#172033]">Client Sign In</h3>
                <p className="text-xs text-[#737B91] mt-0.5">
                  Sign in to view your placed orders & engineering sprints
                </p>
              </div>
              <span className="p-2 rounded-2xl bg-[#F6F5FF] text-[#5665F5]">
                <Briefcase className="w-6 h-6" />
              </span>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 border border-red-200 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#172033] mb-1.5 uppercase tracking-wider">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-[#172033] uppercase tracking-wider">
                    Password
                  </label>
                  <span className="text-[11px] text-[#5665F5] hover:underline cursor-pointer">
                    Forgot Password?
                  </span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#737B91] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-[#E9EAF2] text-xs text-[#172033] focus:outline-none focus:ring-2 focus:ring-[#5665F5]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#5665F5] hover:bg-[#4351E8] text-white font-bold text-xs rounded-2xl shadow-lg shadow-[#5665F5]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Access Client Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick 1-click test client account */}
            <div className="mt-8 pt-6 border-t border-[#E9EAF2]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#737B91] block mb-2">
                1-Click Test Client Login:
              </span>
              <button
                type="button"
                onClick={() => handleQuickLogin('sarah.jenkins@finedge.tech')}
                className="w-full p-3 rounded-2xl border border-[#E9EAF2] hover:border-[#5665F5] hover:bg-[#F6F5FF] transition-all flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl overflow-hidden ring-1 ring-[#5665F5]/30">
                    <img
                      src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80"
                      alt="Sarah Jenkins"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-[#172033]">Sarah Jenkins (VP Engineering)</h4>
                    <p className="text-[11px] text-[#737B91]">FinEdge Technologies • Active Client</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-[#5665F5] text-white text-[11px] font-bold rounded-xl shadow-xs">
                  Fill & Sign In
                </span>
              </button>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-[#737B91]">
            <span>
              Want to place a new project?{' '}
              <Link to="/projects/new" className="text-[#5665F5] font-semibold hover:underline">
                Place Project Order →
              </Link>
            </span>
            <Link to="/admin/login" className="text-gray-500 hover:text-black font-semibold">
              Admin Login →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
