"use client";

import React from 'react';

const products = [
  {
    num: "01",
    icon: "🎂",
    name: "Signature Cakes",
    desc: "Handcrafted layer cakes — chocolate fudge, red velvet, black forest, cheesecake — each baked fresh to order with premium ingredients.",
    price: "From Rs. 1,200"
  },
  {
    num: "02",
    icon: "🧁",
    name: "Pastries & Petit Fours",
    desc: "Buttery croissants, éclairs, fruit tarts, and our beloved patties — the perfect accompaniment to your afternoon tea.",
    price: "From Rs. 120"
  },
  {
    num: "03",
    icon: "🍮",
    name: "Traditional Sweets",
    desc: "Gajar Halwa, Lentil Halwa, and festive mithais crafted from ancestral recipes — pure comfort in every bite.",
    price: "From Rs. 450 / kg"
  },
  {
    num: "04",
    icon: "🥤",
    name: "Faluda & Lassi",
    desc: "Karachi's most iconic Faluda — rose-infused, loaded with basil seeds and ice cream. Paired with our legendary fresh-milk lassi.",
    price: "From Rs. 280"
  },
  {
    num: "05",
    icon: "🍞",
    name: "Artisan Breads & Rusks",
    desc: "Stone-baked sourdough, dinner rolls, and our signature twice-baked rusks — slow-fermented for depth of flavour.",
    price: "From Rs. 200"
  },
  {
    num: "06",
    icon: "🍪",
    name: "Snack Boxes & Nimco",
    desc: "Karachi Mix, Kashmiri Mix, Lazo Boxes, and premium gift hampers — the perfect way to share Ambala's magic.",
    price: "From Rs. 350"
  }
];

const MenuSection = () => {
  return (
    <section id="menu" className="py-32 px-6 md:px-16 max-w-[1400px] mx-auto">
      <div className="text-center mb-20">
        <span className="text-[#c9a84c] text-[10px] tracking-[5px] uppercase mb-5 block">Our Offerings</span>
        <h2 className="text-5xl md:text-7xl leading-[1.1] tracking-[-1px]">
          A Collection of<br /><em className="italic text-[#c9a84c]">Exquisite</em> Delights
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-[2px] bg-[#c9a84c]/10">
        {products.map((product, i) => (
          <div 
            key={i} 
            className="bg-[#110e09] p-12 md:p-16 relative overflow-hidden group hover:bg-[#140f09] transition-colors duration-500 interactive"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="font-serif text-[100px] text-[#c9a84c]/[0.06] leading-none absolute top-5 right-6 group-hover:text-[#c9a84c]/10 transition-colors duration-500">
              {product.num}
            </div>

            <span className="text-3xl mb-6 block grayscale sepia opacity-70">{product.icon}</span>
            <h3 className="font-serif text-3xl text-[#f5ede0] mb-3 leading-tight">{product.name}</h3>
            
            <div className="w-10 h-[1px] bg-[#8a6e2f] my-5 group-hover:w-20 transition-all duration-400" />
            
            <p className="text-[#c4b49a] text-[13px] leading-relaxed mb-8">
              {product.desc}
            </p>
            
            <div className="font-cinzel text-sm text-[#c9a84c] tracking-widest">
              {product.price}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;