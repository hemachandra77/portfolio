import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Track mouse position
    const moveCursor = (e) => {
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };

    // Check if device supports hover (don't show custom cursor on mobile touch screens)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      cursor.style.display = 'none';
      return;
    }

    // Add hover effect for clickable elements
    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') || 
        target.closest('button') ||
        target.closest('.group'); // Our project cards and blog cards use group
        
      if (isClickable) {
        cursor.classList.add('scale-[3]', 'bg-white/30', 'backdrop-blur-sm');
        cursor.classList.remove('bg-[#ff2a2a]');
      }
    };

    const handleMouseOut = () => {
      cursor.classList.remove('scale-[3]', 'bg-white/30', 'backdrop-blur-sm');
      cursor.classList.add('bg-[#ff2a2a]');
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.addEventListener('mouseover', handleMouseOver);
      document.addEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999] bg-[#ff2a2a] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out mix-blend-difference hidden md:block"
      style={{
        transform: 'translate3d(-100px, -100px, 0)' // Start offscreen
      }}
    />
  );
};

export default CustomCursor;
