'use client';

import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import Slide1DiscoverTalent from '@/components/home/Slide1DiscoverTalent';
import Slide2ExploreServices from '@/components/home/Slide2ExploreServices';
import Slide4HowItWorks from '@/components/home/Slide4HowItWorks';
import Slide6WhyChooseUs from '@/components/home/Slide6WhyChooseUs';
import Slide7Testimonials from '@/components/home/Slide7Testimonials';
import PreviousDoneProjects from '@/components/home/PreviousDoneProjects';
import Slide8FinalCTA from '@/components/home/Slide8FinalCTA';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. Slide 1 – Discover Talent */}
      <Slide1DiscoverTalent />

      {/* 3. Slide 2 – Explore Software Services (20 Categories) */}
      <Slide2ExploreServices />

      {/* 3. Slide 4 – How It Works */}
      <Slide4HowItWorks />

      {/* 3. Slide 6 – Why Choose Our Platform? */}
      <Slide6WhyChooseUs />

      {/* 3. Slide 7 – Testimonials */}
      <Slide7Testimonials />

      {/* Previous Done Projects (Super Admin Managed) */}
      <PreviousDoneProjects />

      {/* 3. Slide 8 – Final CTA */}
      <Slide8FinalCTA />

      {/* Main Page Footer Only */}
      <Footer />
    </div>
  );
}
