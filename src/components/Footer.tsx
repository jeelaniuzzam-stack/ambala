"use client";

import React from 'react';

const Footer = () => {
  return (
    <footer className="border-t border-[#c9a84c]/12 pt-20 pb-10 px-6 md:px-16">
      <div className="max-w-[1400px] mx-auto grid md:grid-cols-[2fr_1fr_1fr_1fr] gap-16 mb-16">
        <div>
          <a href="#" className="font-cinzel text-2xl font-bold tracking-[4px] text-[#c9a84c]">
            AMBALA <span className="text-[#c4b49a] font-normal">BAKERS</span>
          </a>
          <p className="mt-5 text-[#c4b49a] text-[13px] leading-loose max-w-[280px]">
            Karachi's most beloved bakery, crafting moments of joy and indulgence since 1950. Three generations. One standard of excellence.
          </p>
        </div>

        <div>
          <h4 className="text-[#c9a84c] text-[10px] tracking-[4px] uppercase mb-7">Menu</h4>
          <ul className="space-y-3.5">
            {['Signature Cakes', 'Pastries', 'Sweets', 'Faluda & Lassi', 'Artisan Breads', 'Gift Hampers'].map(item => (
              <li key={item}>
                <a href="#menu" className="text-[#c4b49a] text-[13px] hover:text-[#f5ede0] transition-colors interactive">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[#c9a84c] text-[10px] tracking-[4px] uppercase mb-7">Company</h4>
          <ul className="space-y-3.5">
            {['Our Story', 'Heritage', 'Locations', 'Catering', 'Wholesale'].map(item => (
              <li key={item}>
                <a href="#" className="text-[#c4b49a] text-[13px] hover:text-[#f5ede0] transition-colors interactive">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-[#c9a84c] text-[10px] tracking-[4px] uppercase mb-7">Contact</h4>
          <ul className="space-y-3.5">
            <li><a href="tel:03362622521" className="text-[#c4b49a] text-[13px] hover:text-[#f5ede0] transition-colors interactive">0336 – 262 – 2521</a></li>
            <li><a href="mailto:Info@ambalabakers.com" className="text-[#c4b49a] text-[13px] hover:text-[#f5ede0] transition-colors interactive">Info@ambalabakers.com</a></li>
            <li><span className="text-[#c4b49a] text-[13px]">PECHS, Karachi</span></li>
            <li><a href="#" className="text-[#c4b49a] text-[13px] hover:text-[#f5ede0] transition-colors interactive">Instagram</a></li>
            <li><a href="#" className="text-[#c4b49a] text-[13px] hover:text-[#f5ede0] transition-colors interactive">Facebook</a></li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto pt-10 border-t border-[#c9a84c]/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[11px] text-[#c4b49a]/40 tracking-widest">© 2024 Ambala Bakers Karachi — All Rights Reserved</p>
        <div className="flex gap-4 items-center">
          {['VISA', 'MASTERCARD', 'SECURE'].map(badge => (
            <div key={badge} className="px-3.5 py-1.5 border border-[#c9a84c]/20 text-[10px] tracking-widest text-[#8a6e2f] uppercase">
              {badge}
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;