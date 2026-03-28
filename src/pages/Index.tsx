"use client";

import React from 'react';
import CustomCursor from '@/components/CustomCursor';
import Loader from '@/components/Loader';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import HeritageStrip from '@/components/HeritageStrip';
import StorySection from '@/components/StorySection';
import Marquee from '@/components/Marquee';
import FeaturedProduct from '@/components/FeaturedProduct';
import MenuSection from '@/components/MenuSection';
import ExperienceSection from '@/components/ExperienceSection';
import Testimonials from '@/components/Testimonials';
import OrderCTA from '@/components/OrderCTA';
import Locations from '@/components/Locations';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-[#0a0805] selection:bg-[#c9a84c] selection:text-[#0a0805]">
      <Loader />
      <CustomCursor />
      <Navbar />
      
      <main>
        <Hero />
        <HeritageStrip />
        <StorySection />
        <Marquee />
        <FeaturedProduct />
        <MenuSection />
        <ExperienceSection />
        <Testimonials />
        <OrderCTA />
        <Locations />
      </main>

      <Footer />
    </div>
  );
};

export default Index;