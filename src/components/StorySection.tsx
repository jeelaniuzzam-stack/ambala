"use client";

import React from 'react';

const StorySection = () => {
  return (
    <section id="story" className="py-20 px-6 md:px-16 max-w-[1400px] mx-auto">
      <div className="text-center mb-20">
        <span className="text-[#c9a84c] text-[10px] tracking-[5px] uppercase mb-5 block">Our Heritage</span>
        <h2 className="text-5xl md:text-7xl leading-[1.1] tracking-[-1px] mb-5">
          Crafted with <em className="italic text-[#c9a84c]">Love</em><br />Since 1950
        </h2>
        <p className="text-[#c4b49a] text-sm leading-loose max-w-[540px] mx-auto">
          Three generations of master bakers, one unwavering commitment — to create moments of pure, indulgent joy through the art of baking.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-24 items-center">
        <div className="relative h-[400px] md:h-[600px]">
          <div className="absolute w-3/4 h-[85%] top-0 left-0 bg-gradient-to-br from-[#1a1208] to-[#2a1e0d] border border-[#c9a84c]/20 flex items-center justify-center overflow-hidden">
            <div className="font-serif text-[120px] text-[#c9a84c]/5 font-semibold tracking-[-5px] leading-[0.85] text-center">
              A<br />B
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-[55%] h-[60%] bg-gradient-to-br from-[#5a1a1a]/40 to-[#c9a84c]/15 border border-[#c9a84c]/30 flex flex-col items-center justify-center gap-3 p-8">
            <div className="font-cinzel text-5xl text-[#c9a84c]">1950</div>
            <div className="text-[10px] tracking-[4px] uppercase text-[#c4b49a] text-center leading-relaxed">
              THE YEAR A LEGACY<br />WAS BORN IN KARACHI
            </div>
          </div>
          <div className="absolute top-1/2 left-[73%] w-[1px] h-[30%] bg-gradient-to-b from-transparent via-[#8a6e2f] to-transparent" />
        </div>

        <div className="space-y-6">
          <h2 className="text-5xl leading-[1.1] tracking-[-1px] mb-8">
            A Story of <em className="italic text-[#c9a84c]">Passion</em> & Craft
          </h2>
          <p className="text-[#c4b49a] text-[15px] leading-loose">
            What began as a modest bakery in the heart of Karachi has grown into the city's most beloved institution of artisanal confectionery. At Ambala, we believe that every cake, every pastry, every sweet is an expression of love.
          </p>
          <p className="text-[#c4b49a] text-[15px] leading-loose">
            Our master bakers guard century-old recipes, blending traditional techniques with the finest imported ingredients to create experiences that linger long after the last bite. From our signature Walnut Chocolate Cake to our legendary Faluda — every recipe tells a story.
          </p>
          <p className="text-[#c4b49a] text-[15px] leading-loose">
            Karachi grew up with Ambala. And Ambala grew with Karachi.
          </p>
          <div className="font-serif italic text-4xl text-[#8a6e2f] mt-10">
            Ambala Bakers
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;