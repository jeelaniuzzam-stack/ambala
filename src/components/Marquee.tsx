"use client";

import React from 'react';

const items = [
  "Walnut Chocolate Cake", "Signature Faluda", "Fresh Lassi", "Cheesecake", 
  "Gajar Halwa", "Artisan Breads", "Kashmiri Mix", "Karachi Mix", 
  "Fresh Juices", "Premium Cookies"
];

const Marquee = () => {
  return (
    <div className="border-y border-[#c9a84c]/10 py-7 overflow-hidden my-20 bg-[#c9a84c]/[0.02]">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-16 px-8">
            {items.map((item, j) => (
              <div key={j} className="flex items-center gap-16 font-serif text-xl text-[#c4b49a] tracking-[2px]">
                {item}
                <span className="text-[#c9a84c] text-[8px]">◆</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;