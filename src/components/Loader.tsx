"use client";

import React, { useEffect, useState } from 'react';

const Loader = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-[#0a0805] z-[99999] flex flex-col items-center justify-center gap-8 transition-all duration-800">
      <div className="font-cinzel text-3xl text-[#c9a84c] tracking-[6px] animate-pulse">
        AMBALA
      </div>
      <div className="w-0 h-[1px] bg-[#c9a84c] animate-[loadLine_2s_ease-out_0.5s_forwards]" />
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes loadLine {
          to { width: 200px; }
        }
      `}} />
    </div>
  );
};

export default Loader;