"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={cn(
      "fixed top-0 w-full z-[1000] transition-all duration-500 px-6 md:px-16 py-7 flex items-center justify-between",
      isScrolled ? "bg-[#0a0805]/95 backdrop-blur-xl py-4 border-b border-[#c9a84c]/10" : "bg-gradient-to-b from-[#0a0805]/95 to-transparent"
    )}>
      <a href="#" className="font-cinzel text-xl md:text-2xl font-bold tracking-[4px] text-[#c9a84c]">
        AMBALA <span className="text-[#c4b49a] font-normal">BAKERS</span>
      </a>
      
      <ul className="hidden md:flex items-center gap-12">
        {['story', 'menu', 'experience', 'contact'].map((item) => (
          <li key={item}>
            <button 
              onClick={() => scrollTo(item)}
              className="text-[#c4b49a] text-[11px] tracking-[3px] uppercase font-normal hover:text-[#c9a84c] transition-colors relative group"
            >
              {item.replace('-', ' ')}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c9a84c] transition-all duration-400 group-hover:w-full" />
            </button>
          </li>
        ))}
      </ul>

      <button 
        onClick={() => scrollTo('order')}
        className="border border-[#c9a84c] text-[#c9a84c] px-7 py-2.5 text-[11px] tracking-[3px] uppercase hover:bg-[#c9a84c] hover:text-[#0a0805] transition-all duration-400 interactive"
      >
        Order Now
      </button>
    </nav>
  );
};

export default Navbar;