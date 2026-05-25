import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CursorGlow() {
  const [visible, setVisible] = useState(false);
  
  // Use offscreen default to avoid flashing in top-left on render
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Soft spring config for luxury delayed trailing effect
  const springConfig = { damping: 35, stiffness: 180, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Detect mobile device to disable custom cursor (avoid layout and performance lag)
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) return;

    // Apply css class to body to hide standard cursor on desktop
    document.body.classList.add('custom-cursor-active');

    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', moveMouse);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', moveMouse);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <>
      {/* Outer ambient luxury spotlight (glowing orb behind elements) */}
      <motion.div
        className="fixed top-0 left-0 w-[450px] h-[450px] rounded-full pointer-events-none z-[2147483645] mix-blend-screen hidden lg:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          background: 'radial-gradient(circle, rgba(227, 11, 93, 0.08) 0%, rgba(227, 11, 93, 0.02) 45%, rgba(0, 0, 0, 0) 70%)',
        }}
      />
      
      {/* Elegant minimalist cursor ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-rose-500/40 pointer-events-none z-[2147483647] hidden lg:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
 
      {/* Tiny sharp ruby core point */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-rose-500 rounded-full pointer-events-none z-[2147483647] hidden lg:block shadow-[0_0_8px_#e30b5d,0_0_15px_#e30b5d]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />
    </>
  );
}
