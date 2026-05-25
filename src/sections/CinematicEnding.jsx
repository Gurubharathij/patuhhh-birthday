import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Gift } from 'lucide-react';
import { CONFIG } from '../config';

export default function CinematicEnding({ onActionClick }) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.35, once: false });
  const canvasRef = useRef(null);

  const [fadeStep, setFadeStep] = useState(-1);
  const { fades, mainCelebration, subCelebration, buttonText } = CONFIG.ending;

  // 1. Canvas Deep Red Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = [];
    const maxParticles = 40;

    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.25 + 0.05,
        opacity: Math.random() * 0.4 + 0.1,
        dirY: -1 // Drift upwards slowly
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < maxParticles; i++) {
        const p = particles[i];
        ctx.beginPath();
        ctx.fillStyle = `rgba(139, 0, 22, ${p.opacity})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        p.y += p.speed * p.dirY;

        // Wrap around bottom
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
      }
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // 2. Progressive Text Fades
  useEffect(() => {
    if (!isInView) {
      setFadeStep(-1);
      return;
    }

    let step = 0;
    const progressFades = () => {
      if (step < fades.length) {
        setFadeStep(step);
        step++;
        setTimeout(progressFades, 1500); // 1.5s reading time per fade
      } else {
        setFadeStep(fades.length); // Final reveal phase
      }
    };

    const startTimeout = setTimeout(progressFades, 500);
    return () => clearTimeout(startTimeout);
  }, [isInView, fades]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-screen bg-black flex flex-col items-center justify-center overflow-hidden px-6 select-none z-10"
    >
      {/* Background Floating Red Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />

      {/* Cinematic Glowing Background Orbs */}
      <div className="absolute top-[30%] left-[20%] w-[350px] h-[350px] bg-rose-950/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[20%] w-[300px] h-[300px] bg-red-950/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      {/* Text Container */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl h-[350px] justify-center">
        <AnimatePresence mode="wait">
          
          {/* Phase 1: Progressive emotional quotes */}
          {fadeStep >= 0 && fadeStep < fades.length && (
            <motion.h3
              key={`fade-${fadeStep}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.8 }}
              className="font-serif italic text-lg sm:text-2xl text-zinc-400 tracking-wider"
            >
              {fades[fadeStep]}
            </motion.h3>
          )}

          {/* Phase 2: Massive Celebration Text reveal */}
          {fadeStep === fades.length && (
            <motion.div
              key="celebration-final"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {/* Cursive Name banner */}
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="font-cursive text-4xl sm:text-5xl md:text-6xl text-rose-400 text-glow-red leading-normal"
              >
                Patuhhhh ❤️
              </motion.span>

              {/* Glowing Serif Birthday Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[0.2em] text-zinc-100 text-glow-red mt-2"
              >
                Happy Birthday
              </motion.h2>

              {/* Subtitle thank you */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 1.1, duration: 1 }}
                className="font-sans text-xs sm:text-sm tracking-[0.25em] uppercase text-zinc-400 mt-5 font-bold"
              >
                {subCelebration}
              </motion.p>

              {/* Glowing Final CTA Button */}
              <motion.button
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 194, 51, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                onClick={onActionClick}
                className="glass-panel px-9 py-4 rounded-full mt-10 border-amber-500/35 text-amber-200 text-glow-gold hover:text-white font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.2em] cursor-pointer shadow-[0_0_15px_rgba(255,194,51,0.15)] flex items-center gap-2.5 transition-all duration-300"
              >
                <Gift className="w-4 h-4 text-amber-400 fill-amber-400 animate-heartbeat" />
                {buttonText}
              </motion.button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </section>
  );
}
