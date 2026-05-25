import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Heart } from 'lucide-react';
import { CONFIG } from '../config';

export default function SecretLetter() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.25, once: false });
  const [revealedParagraphs, setRevealedParagraphs] = useState([]);
  
  const { title, paragraphs } = CONFIG.secretLetter;

  // 1. Scroll-bound emotional audio cue (Speed up heartbeat to 76 BPM and increase music volume smoothly when reading)
  useEffect(() => {
    if (isInView) {
      if (window.updateHeartbeat) window.updateHeartbeat(76, 0.42);
      if (window.setMusicVolume) window.setMusicVolume(42); // Elevate music volume for emotional letter reading
    } else {
      if (window.updateHeartbeat) window.updateHeartbeat(62, 0.2);
      if (window.setMusicVolume) window.setMusicVolume(25); // Normalize back to resting level
    }
  }, [isInView]);

  // 2. Progressive Paragraph Typewriter Reveal
  useEffect(() => {
    if (!isInView) {
      setRevealedParagraphs([]);
      return;
    }

    let currentPar = 0;
    const revealNext = () => {
      if (currentPar < paragraphs.length) {
        setRevealedParagraphs((prev) => [...prev, paragraphs[currentPar]]);
        currentPar++;
        // Reveal each paragraph sequentially
        setTimeout(revealNext, 1800);
      }
    };

    // Delay start of reading slightly
    const startTimeout = setTimeout(revealNext, 600);
    return () => clearTimeout(startTimeout);
  }, [isInView, paragraphs]);

  // 3. Spawns drifting 3D Rose Petals
  const rosePetals = Array.from({ length: 14 }).map((_, idx) => ({
    id: idx,
    x: Math.random() * 90 + 5, // starting left %
    delay: Math.random() * 8,
    duration: Math.random() * 6 + 7,
    scale: Math.random() * 0.6 + 0.4,
    rotation: Math.random() * 360,
    sway: Math.random() * 60 + 30
  }));

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-screen py-24 px-4 sm:px-12 md:px-24 bg-[#0a0503] flex items-center justify-center overflow-hidden select-none"
      style={{
        backgroundImage: 'radial-gradient(circle at center, #1c0a06 0%, #060201 80%)'
      }}
    >
      {/* 3D Falling Rose Petals Layer */}
      <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
        {isInView && rosePetals.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{ 
              opacity: 0, 
              y: -50, 
              x: `${petal.x}%`, 
              rotate: petal.rotation,
              rotateX: 0,
              rotateY: 0
            }}
            animate={{ 
              opacity: [0, 0.8, 0.8, 0],
              y: window.innerHeight + 100,
              x: [`${petal.x}%`, `${petal.x + (petal.sway / 10)}%`, `${petal.x - (petal.sway / 10)}%`, `${petal.x}%`],
              rotate: petal.rotation + 360,
              rotateX: 180,
              rotateY: 360
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: "linear"
            }}
            style={{ scale: petal.scale }}
            className="absolute w-5 h-7 bg-gradient-to-br from-rose-600 via-rose-700 to-red-950 rounded-br-[15px] rounded-tl-[15px] shadow-[0_4px_8px_rgba(0,0,0,0.3)] filter blur-[0.5px]"
          />
        ))}
      </div>

      {/* Atmospheric candlelight flickering overlay */}
      <div className="absolute inset-0 bg-radial-gradient from-amber-500/5 via-transparent to-transparent opacity-80 mix-blend-screen pointer-events-none" />

      {/* Static ambient background details (Shadowy wooden texture overlays & Roses outline) */}
      <div className="absolute bottom-[5%] right-[5%] w-36 h-36 md:w-56 md:h-56 opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" stroke="#e30b5d" strokeWidth="1" className="w-full h-full">
          {/* SVG Rose silhouette */}
          <path d="M50 20 C40 10, 20 20, 35 40 C20 50, 30 70, 50 60 C70 70, 80 50, 65 40 C80 20, 60 10, 50 20 Z" />
          <path d="M50 60 C50 75, 40 85, 30 90" />
          <path d="M50 70 C55 75, 65 72, 70 80" />
        </svg>
      </div>

      {/* Interactive Flickering Candle Graphic in Top-Right */}
      <div className="absolute top-8 right-8 md:top-16 md:right-24 z-20 flex flex-col items-center pointer-events-none select-none">
        {/* Glow behind candle */}
        <div className="absolute w-20 h-20 bg-amber-500/10 rounded-full blur-xl animate-pulse" />
        
        {/* Flickering Flame */}
        <motion.div 
          animate={{ 
            scaleY: [1, 1.15, 0.9, 1.1, 1],
            scaleX: [1, 0.9, 1.05, 0.95, 1],
            translateX: [0, 1, -1, 0.5, 0],
            filter: ["blur(0.5px)", "blur(0.8px)", "blur(0.4px)", "blur(0.6px)", "blur(0.5px)"]
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-3.5 h-6 bg-gradient-to-t from-amber-600 via-amber-400 to-amber-100 rounded-full shadow-[0_0_12px_#f59e0b,0_0_25px_#f59e0b] origin-bottom"
        />
        {/* Wax pillar */}
        <div className="w-5 h-16 bg-gradient-to-r from-stone-800 via-stone-700 to-stone-900 rounded-t-sm shadow-md mt-1 border-t border-amber-500/20" />
      </div>

      {/* Main Old Parchment Letter Container */}
      <motion.div 
        initial={{ opacity: 0, y: 50, rotate: -1 }}
        whileInView={{ opacity: 1, y: 0, rotate: -0.5 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="relative w-full max-w-2xl bg-[#fbf5e6] shadow-[0_15px_45px_rgba(0,0,0,0.65),0_5px_15px_rgba(139,0,22,0.1)] rounded-[4px] px-8 py-12 md:px-16 md:py-16 text-[#3a2c1f] border border-[#ebd8b7] z-10 select-text"
      >
        {/* Grungy deckled paper edge effects */}
        <div className="absolute inset-2 border border-[#dcc5a1]/40 rounded-[2px] pointer-events-none" />
        
        {/* Subtle vintage paper ring stain/watermark */}
        <div className="absolute top-[15%] left-[10%] w-24 h-24 border border-brown-500/5 rounded-full pointer-events-none rotate-12" />

        {/* Paper title */}
        <div className="flex items-center gap-2.5 pb-6 border-b border-[#d8c39e] mb-8">
          <Heart className="w-5 h-5 text-rose-800 fill-rose-800/10 animate-heartbeat" />
          <span className="font-serif text-xs uppercase tracking-[0.25em] text-[#6d5138] font-bold">
            {title}
          </span>
        </div>

        {/* Cursive text rendering */}
        <div className="flex flex-col gap-6 font-cursive text-2xl sm:text-3xl text-[#2b1f13] leading-relaxed">
          {revealedParagraphs.map((para, pIdx) => (
            <motion.p
              key={pIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="first:font-bold first:text-[#521c17] last:text-right last:italic last:text-[#521c17]"
            >
              {para}
            </motion.p>
          ))}

          {/* Blink cursor if reading is in progress */}
          {revealedParagraphs.length > 0 && revealedParagraphs.length < paragraphs.length && (
            <div className="flex justify-start">
              <span className="w-2 h-6 bg-rose-800 animate-pulse mt-2" />
            </div>
          )}
        </div>

      </motion.div>
    </section>
  );
}
