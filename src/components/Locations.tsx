"use client";

import React from 'react';

const Locations = () => {
  return (
    <section id="contact" className="py-32 px-6 md:px-16 max-w-[1400px] mx-auto">
      <div className="text-center mb-20">
        <span className="text-[#c9a84c] text-[10px] tracking-[5px] uppercase mb-5 block">Find Us</span>
        <h2 className="text-5xl md:text-7xl leading-[1.1] tracking-[-1px]">
          Our<br /><em className="italic text-[#c9a84c]">Locations</em>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-[2px] bg-[#c9a84c]/10">
        <div className="bg-[#110e09] p-12 md:p-16 hover:bg-[#14100a] transition-colors duration-400">
          <span className="text-[#c9a84c] text-[10px] tracking-[4px] uppercase mb-7 block">Flagship · PECHS</span>
          <h3 className="font-serif text-4xl text-[#f5ede0] mb-6">Block 6, PECHS<br />Karachi</h3>
          <div className="w-10 h-[1px] bg-[#8a6e2f] my-8" />
          <div className="text-[13px] leading-[2.2] text-[#c4b49a]">
            61/Q Block 6, PECHS, Karachi
            <strong className="text-[#f5ede0] font-normal block mt-3">📞 0336 – 262 – 2521</strong>
            <strong className="text-[#f5ede0] font-normal block mt-1">⏰ Open Daily · 8:00 AM – 11:00 PM</strong>
            <strong className="text-[#f5ede0] font-normal block mt-1">📧 Info@ambalabakers.com</strong>
          </div>
        </div>

        <div className="bg-[#110e09] p-12 md:p-16 hover:bg-[#14100a] transition-colors duration-400">
          <span className="text-[#c9a84c] text-[10px] tracking-[4px] uppercase mb-7 block">Online Orders</span>
          <h3 className="font-serif text-4xl text-[#f5ede0] mb-6">Citywide<br />Delivery</h3>
          <div className="w-10 h-[1px] bg-[#8a6e2f] my-8" />
          <div className="text-[13px] leading-[2.2] text-[#c4b49a]">
            We deliver fresh across all major areas of Karachi — DHA, Clifton, Gulshan, North Nazimabad, Saddar, and beyond.
            <strong className="text-[#f5ede0] font-normal block mt-3">💳 Visa · Mastercard · Bank Transfer</strong>
            <strong className="text-[#f5ede0] font-normal block mt-1">🚗 Same-day delivery available</strong>
            <strong className="text-[#f5ede0] font-normal block mt-1">🎁 Corporate & wedding orders welcome</strong>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Locations;