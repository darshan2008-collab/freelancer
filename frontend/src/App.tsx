import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from '@/context/AppContext';
import Navbar from '@/components/layout/Navbar';
import AuthModal from '@/components/auth/AuthModal';

// Pages
import HomePage from '@/app/page';
import FreelancersPage from '@/app/freelancers/page';
import ProjectsPage from '@/app/projects/page';
import PostProjectPage from '@/app/projects/new/page';
import ProjectDetailPage from '@/app/projects/[id]/page';
import CategoriesPage from '@/app/categories/page';
import FreelancerDashboard from '@/app/dashboard/freelancer/page';
import ClientDashboard from '@/app/dashboard/client/page';
import AdminDashboard from '@/app/dashboard/admin/page';
import TeamAdminDashboard from '@/app/dashboard/team/page';
import MessagesPage from '@/app/dashboard/messages/page';
import EarningsPage from '@/app/dashboard/earnings/page';

// Dedicated Single Unified Login Page
import LoginPage from '@/pages/LoginPage';

function AppLayout() {
  const { pathname } = useLocation();
  const { recordActiveSession, currentUser } = useApp();
  const isStandaloneAuth = ['/login', '/signup', '/client/login', '/admin/login'].includes(pathname);

  useEffect(() => {
    recordActiveSession(pathname);
  }, [pathname, currentUser.id, currentUser.name]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172033] antialiased">
      {/* Hide Header & Footer completely on standalone Login / Sign Up pages */}
      {!isStandaloneAuth && (
        <div className="sticky top-0 z-50 w-full">
          <Navbar />
        </div>
      )}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage initialMode="login" />} />
          <Route path="/signup" element={<LoginPage initialMode="signup" />} />
          <Route path="/client/login" element={<LoginPage initialMode="login" />} />
          <Route path="/admin/login" element={<LoginPage initialMode="login" />} />
          <Route path="/freelancers" element={<HomePage />} />
          <Route path="/projects" element={<PostProjectPage />} />
          <Route path="/projects/new" element={<PostProjectPage />} />
          <Route path="/projects/:id" element={<ProjectDetailPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/dashboard/freelancer" element={<FreelancerDashboard />} />
          <Route path="/dashboard/client" element={<ClientDashboard />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/dashboard/team" element={<TeamAdminDashboard />} />
          <Route path="/dashboard/messages" element={<MessagesPage />} />
          <Route path="/dashboard/earnings" element={<EarningsPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppLayout />
      </AppProvider>
    </BrowserRouter>
  );
}
