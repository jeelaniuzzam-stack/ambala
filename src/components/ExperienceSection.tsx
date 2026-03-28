"use client";

import React from 'react';

const pillars = [
  {
    num: "I.",
    title: "Fresh Daily, Always",
    text: "Nothing leaves our kitchen more than 24 hours old. Every morning begins with fresh ingredients and the dedication of our master bakers."
  },
  {
    num: "II.",
    title: "Premium Ingredients",
    text: "From Belgian chocolate to pure Kashmiri saffron — we source the world's finest to ensure every bite exceeds expectation."
  },
  {
    num: "III.",
    title: "Citywide Delivery",
    text: "Our refrigerated delivery fleet brings Ambala's freshness directly to your doorstep, across all of Karachi."
  },
  {
    num: "IV.",
    title: "Secure Online Payments",
    text: "Order seamlessly with Visa, Mastercard, and bank transfers. Your trust in us is honoured with the highest security standards."
  }
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-32 px-6 md:px-16 max-w-[1400px] mx-auto">
      <div className="grid md:grid-cols-2 gap-24 items-start">
        <div>
          <h2 className="text-6xl md:text-7xl leading-[1.05] tracking-[-1px]">
            The Ambala<br /><em className="italic text-[#c9a84c]">Promise</em>
          </h2>
          <p className="mt-8 text-[#c4b49a] text-[15px] leading-loose">
            For over seven decades, our commitment has never wavered. Every ingredient is sourced with intention. Every recipe perfected through generations. Every product made fresh, daily — because our customers deserve nothing less than perfection.
          </p>
        </div>

        <div className="flex flex-col">
          {pillars.map((pillar, i) => (
            <div 
              key={i} 
              className="py-8 border-b border-[#c9a84c]/12 flex gap-8 items-start group hover:pl-4 transition-all duration-400 interactive"
            >
              <span className="font-cinzel text-[11px] text-[#c9a84c] tracking-widest pt-1">{pillar.num}</span>
              <div>
                <h3 className="font-serif text-2xl text-[#f5ede0] mb-2">{pillar.title}</h3>
                <p className="text-[#c4b49a] text-[13px] leading-relaxed">{pillar.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;