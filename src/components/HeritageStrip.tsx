"use client";

import React from 'react';

const stats = [
  { num: "75+", label: "Years of Excellence" },
  { num: "50+", label: "Signature Creations" },
  { num: "4", label: "Locations in Karachi" },
  { num: "1M+", label: "Delighted Customers" },
];

const HeritageStrip = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-[#c9a84c]/10 border-y border-[#c9a84c]/10 my-20">
      {stats.map((stat, i) => (
        <div 
          key={i} 
          className="bg-[#0a0805] py-12 md:py-16 px-10 text-center hover:bg-[#c9a84c]/5 transition-colors duration-400"
        >
          <div className="font-serif text-6xl md:text-7xl text-[#c9a84c] leading-none mb-2">
            {stat.num.includes('+') ? (
              <>
                {stat.num.replace('+', '')}<sup className="text-3xl">+</sup>
              </>
            ) : stat.num}
          </div>
          <div className="text-[10px] tracking-[3px] uppercase text-[#c4b49a]">
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeritageStrip;