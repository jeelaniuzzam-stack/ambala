"use client";

import React from 'react';

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(90,26,26,0.35)_0%,transparent_70%),radial-gradient(ellipse_60%_40%_at_80%_20%,rgba(201,168,76,0.08)_0%,transparent_60%),linear-gradient(160deg,#0d0a06_0%,#0a0805_40%,#0f0b07_100%)]" />
      
      {/* Ornament */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-[#c9a84c]/10 rounded-full animate-spin-slow pointer-events-none">
        <div className="absolute inset-10 border border-[#c9a84c]/5 rounded-full" />
        <div className="absolute inset-20 border border-[#c9a84c]/3 rounded-full" />
      </div>

      <div className="relative z-10 text-center px-5 max-w-4xl">
        <div className="flex items-center justify-center gap-5 mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300 fill-mode-forwards opacity-0">
          <div className="w-12 h-[1px] bg-[#8a6e2f]" />
          <span className="text-[#c9a84c] text-[10px] tracking-[6px] uppercase">Est. 1950 · Karachi, Pakistan</span>
          <div className="w-12 h-[1px] bg-[#8a6e2f]" />
        </div>

        <h1 className="text-[72px] md:text-[140px] leading-[0.9] tracking-[-2px] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 fill-mode-forwards opacity-0">
          Ambala<br />
          <em className="italic text-[#c9a84c] text-[0.6em] tracking-[4px] block mt-4">Bakers</em>
        </h1>

        <p className="text-[#c4b49a] text-sm md:text-base tracking-[2px] font-extralight mb-14 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700 fill-mode-forwards opacity-0">
          Where every creation is a masterpiece of flavour & tradition
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-1000 fill-mode-forwards opacity-0">
          <a href="#menu" className="bg-[#c9a84c] text-[#0a0805] px-12 py-4 text-[11px] tracking-[3px] uppercase font-medium hover:bg-[#e2c77a] transition-all duration-400 interactive">
            Explore Our Menu
          </a>
          <a href="#story" className="border border-[#c9a84c]/30 text-[#c4b49a] px-12 py-4 text-[11px] tracking-[3px] uppercase font-light hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-400 interactive">
            Our Heritage
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-[1500ms] fill-mode-forwards opacity-0">
        <span className="text-[9px] tracking-[4px] uppercase text-[#8a6e2f]">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-[#8a6e2f] to-transparent animate-pulse" />
      </div>
    </section>
  );
};

export default Hero;