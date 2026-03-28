"use client";

import React from 'react';

const FeaturedProduct = () => {
  return (
    <div className="px-6 md:px-16 max-w-[1400px] mx-auto mb-2">
      <div className="bg-[#110e09] border border-[#c9a84c]/15 p-10 md:p-20 grid md:grid-cols-2 gap-20 items-center relative overflow-hidden">
        <div className="absolute top-10 right-16 font-serif text-[120px] text-[#c9a84c]/[0.03] tracking-[-4px] leading-none pointer-events-none hidden md:block">
          SIGNATURE
        </div>
        
        <div className="relative z-10">
          <span className="text-[#c9a84c] text-[10px] tracking-[5px] uppercase mb-6 block">★ &nbsp; Chef's Masterpiece</span>
          <h2 className="text-6xl md:text-7xl leading-[0.9] tracking-[-1px] mb-8">
            Walnut<br />
            <em className="italic text-[#c9a84c]">Chocolate</em><br />
            Cake
          </h2>
          <p className="text-[#c4b49a] text-[15px] leading-loose mb-10">
            Our most celebrated creation. A symphony of dark Belgian chocolate and hand-selected Persian walnuts, layered with silken ganache and finished with pure gold leaf. A slice of timeless luxury.
          </p>
          <a href="#order" className="bg-[#c9a84c] text-[#0a0805] px-12 py-4 text-[11px] tracking-[3px] uppercase font-medium hover:bg-[#e2c77a] transition-all duration-400 interactive inline-block">
            Order This Cake
          </a>
        </div>

        <div className="h-[380px] bg-gradient-to-br from-[#1c1409] to-[#251a0a] border border-[#c9a84c]/12 relative flex items-center justify-center">
          <div className="font-serif text-[180px] text-[#c9a84c]/[0.08] tracking-[-8px] leading-none">
            WC
          </div>
          <div className="absolute bottom-8 right-8 w-24 h-24 rounded-full border border-[#c9a84c] flex flex-col items-center justify-center text-center gap-0.5">
            <div className="font-cinzel text-[10px] text-[#c9a84c] tracking-wider">SINCE</div>
            <div className="text-[8px] text-[#8a6e2f] tracking-wider">1950</div>
            <div className="font-cinzel text-[10px] text-[#c9a84c] tracking-wider mt-0.5">ICONIC</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProduct;