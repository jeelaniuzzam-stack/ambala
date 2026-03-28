"use client";

import React from 'react';

const testimonials = [
  {
    text: "The walnut chocolate cake brings back the most beautiful childhood memories. There is nothing like it in all of Karachi.",
    author: "Sara M.",
    initial: "S"
  },
  {
    text: "Ambala's Faluda is in a class of its own. I've tried it across the city — nothing comes close to the original. Simply divine.",
    author: "Ahmed K.",
    initial: "A"
  },
  {
    text: "We order our eid hampers exclusively from Ambala. The quality, the presentation, the taste — absolutely world-class every single time.",
    author: "Fatima R.",
    initial: "F"
  }
];

const Testimonials = () => {
  return (
    <section className="py-32 px-6 md:px-16 max-w-[1400px] mx-auto">
      <div className="text-center mb-20">
        <span className="text-[#c9a84c] text-[10px] tracking-[5px] uppercase mb-5 block">Voices of Delight</span>
        <h2 className="text-5xl md:text-7xl leading-[1.1] tracking-[-1px]">
          What Our<br /><em className="italic text-[#c9a84c]">Patrons</em> Say
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-[2px] bg-[#c9a84c]/10">
        {testimonials.map((test, i) => (
          <div key={i} className="bg-[#110e09] p-10 md:p-14 relative overflow-hidden">
            <span className="font-serif text-8xl text-[#c9a84c]/15 leading-[0.6] mb-6 block">"</span>
            <p className="font-serif italic text-[22px] text-[#f5ede0] leading-relaxed mb-8 font-light">
              {test.text}
            </p>
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#8a6e2f] to-[#5a1a1a] flex items-center justify-center font-cinzel text-sm text-[#0a0805]">
                {test.initial}
              </div>
              <div>
                <div className="text-[13px] tracking-[2px] uppercase text-[#c4b49a]">{test.author}</div>
                <div className="text-[#c9a84c] text-[12px] mt-1">★★★★★</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;