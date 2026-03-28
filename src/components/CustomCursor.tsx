"use client";

import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('.interactive')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  useEffect(() => {
    const animateRing = () => {
      setRingPosition(prev => ({
        x: prev.x + (position.x - prev.x) * 0.15,
        y: prev.y + (position.y - prev.y) * 0.15
      }));
      requestAnimationFrame(animateRing);
    };
    const animationId = requestAnimationFrame(animateRing);
    return () => cancelAnimationFrame(animationId);
  }, [position]);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      <div 
        className="absolute w-2 h-2 bg-[#c9a84c] rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform duration-100"
        style={{ left: position.x, top: position.y }}
      />
      <div 
        className="absolute border border-[#c9a84c]/50 rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out"
        style={{ 
          left: ringPosition.x, 
          top: ringPosition.y,
          width: isHovering ? '60px' : '36px',
          height: isHovering ? '60px' : '36px',
          borderColor: isHovering ? 'rgba(201,168,76,0.8)' : 'rgba(201,168,76,0.5)'
        }}
      />
    </div>
  );
};

export default CustomCursor;