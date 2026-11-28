import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import RoleSwitcherBanner from '@/components/common/RoleSwitcherBanner';
import Navbar from '@/components/layout/Navbar';
import AuthModal from '@/components/auth/AuthModal';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'NEXTERA Technologies | Hardware, Software & Video Editing Studio',
  description: 'Where Great Ideas Meet Exceptional Developers. Connect with verified elite software developers, AI engineers, and DevOps architects.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased light`}
      style={{ colorScheme: 'light' }}
    >
      <body className="min-h-full flex flex-col bg-white text-[#172033] antialiased selection:bg-[#5665F5]/20 selection:text-[#5665F5]">
        <AppProvider>
          <RoleSwitcherBanner />
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <AuthModal />
        </AppProvider>
      </body>
    </html>
  );
}
