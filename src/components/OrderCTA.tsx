"use client";

import React from 'react';

const OrderCTA = () => {
  return (
    <section id="order" className="px-6 md:px-16 max-w-[1400px] mx-auto mb-32">
      <div className="bg-gradient-to-br from-[#1a1007] via-[#1f1508] to-[#150e06] border border-[#c9a84c]/20 p-16 md:p-24 text-center relative overflow-hidden">
        <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(201,168,76,0.06),transparent_70%)] pointer-events-none" />
        
        <div className="relative z-10">
          <span className="text-[#c9a84c] text-[10px] tracking-[6px] uppercase mb-6 block">Place Your Order</span>
          <h2 className="text-5xl md:text-8xl leading-none tracking-[-2px] mb-6">
            Ready to<br /><em className="italic text-[#c9a84c]">Indulge?</em>
          </h2>
          <p className="text-[#c4b49a] text-[15px] leading-loose max-w-[500px] mx-auto mb-12">
            Order online for home delivery across Karachi, or visit one of our beautiful bakeries. We accept Visa, Mastercard, and all major payment methods.
          </p>
          
          <div className="flex flex-wrap justify-center gap-5 mb-10">
            <a href="tel:03362622521" className="bg-[#c9a84c] text-[#0a0805] px-12 py-4 text-[11px] tracking-[3px] uppercase font-medium hover:bg-[#e2c77a] transition-all duration-400 interactive">
              Call to Order
            </a>
            <a href="#contact" className="border border-[#c9a84c]/30 text-[#c4b49a] px-12 py-4 text-[11px] tracking-[3px] uppercase font-light hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-400 interactive">
              Find a Location
            </a>
          </div>

          <div className="flex items-center justify-center gap-3 text-[13px] text-[#c4b49a] tracking-[2px]">
            <span>Call us · </span>
            <a href="tel:03362622521" className="text-[#c9a84c] tracking-[3px] font-cinzel text-base interactive">0336 – 262 – 2521</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderCTA;