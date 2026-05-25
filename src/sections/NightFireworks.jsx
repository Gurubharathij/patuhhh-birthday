import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Heart } from 'lucide-react';
import FireworksCanvas from '../components/FireworksCanvas';
import { CONFIG } from '../config';

const LOVE_DETAILS = [
  { text: "my peace", top: "15%", left: "10%", delay: 0.5 },
  { text: "my favorite person", top: "28%", right: "12%", delay: 3.2 },
  { text: "my safe place", top: "55%", left: "6%", delay: 1.5 },
  { text: "forever", top: "22%", right: "28%", delay: 5.0 },
  { text: "home", top: "68%", right: "8%", delay: 6.8 },
  { text: "with you", top: "42%", left: "20%", delay: 8.5 }
];

export default function NightFireworks({ isOpen, onClose }) {
  const [phase, setPhase] = useState(0); // 0: quote 1, 1: quote 2, 2: finale declaration
  const [beatScale, setBeatScale] = useState(1);
  const { quote1, quote2, loveDeclaration } = CONFIG.fireworksScreen;

  // 1. Cinematic progressive text timing
  useEffect(() => {
    if (!isOpen) {
      setPhase(0);
      return;
    }

    const t1 = setTimeout(() => setPhase(1), 2400); // Quote 2
    const t2 = setTimeout(() => setPhase(2), 5200); // Love declaration

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isOpen]);

  // 2. Simulated Heartbeat LFO synchronized with music tempo (~70 BPM)
  useEffect(() => {
    if (!isOpen) return;

    const bpm = 70;
    const msPerBeat = (60 / bpm) * 1000;

    const heartbeatInterval = setInterval(() => {
      // Lub-thump rhythm
      setBeatScale(1.035);
      setTimeout(() => setBeatScale(1.015), 150);
      setTimeout(() => setBeatScale(1.045), 300);
      setTimeout(() => setBeatScale(1.0), 500);
    }, msPerBeat);

    return () => clearInterval(heartbeatInterval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="fixed inset-0 w-full h-full bg-gradient-to-b from-[#020207] via-[#04020c] to-[#010002] z-[999999] flex flex-col justify-between overflow-hidden select-none"
      >
        {/* Dynamic Keyframes Styling Injection */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes shimmerSweep {
            0% { background-position: -200% center; }
            100% { background-position: 200% center; }
          }
          .shimmer-text {
            background: linear-gradient(
              to right,
              #ffe4e6 15%,
              #fb7185 35%,
              #f472b6 55%,
              #fb7185 75%,
              #ffe4e6 90%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: shimmerSweep 5.5s linear infinite;
          }
          @keyframes auroraWiggle {
            0% { transform: translateY(0px) scale(1.0); opacity: 0.12; }
            50% { transform: translateY(-15px) scale(1.05); opacity: 0.22; }
            100% { transform: translateY(0px) scale(1.0); opacity: 0.12; }
          }
          .aurora-panel {
            animation: auroraWiggle 15s ease-in-out infinite;
          }
          @keyframes treeSway {
            0% { transform: rotate(0deg); }
            50% { transform: rotate(1.8deg); }
            100% { transform: rotate(0deg); }
          }
          .tree-sway-node {
            animation: treeSway 8s ease-in-out infinite;
            transform-origin: 120px 250px;
          }
          @keyframes glowBeat {
            0% { box-shadow: 0 0 15px rgba(244, 114, 182, 0.15), inset 0 0 10px rgba(244, 114, 182, 0.05); }
            50% { box-shadow: 0 0 35px rgba(244, 114, 182, 0.45), inset 0 0 20px rgba(244, 114, 182, 0.2); }
            100% { box-shadow: 0 0 15px rgba(244, 114, 182, 0.15), inset 0 0 10px rgba(244, 114, 182, 0.05); }
          }
          .heartbeat-border-glow {
            animation: glowBeat 2s infinite ease-in-out;
          }
        `}} />

        {/* 1. Atmospheric Aurora Light Waves */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute bottom-[10%] left-0 w-full h-[40vh] bg-gradient-to-t from-pink-950/5 via-indigo-950/10 to-transparent blur-[80px] pointer-events-none aurora-panel" />
          <div className="absolute top-[5%] right-0 w-[60%] h-[50vh] bg-[radial-gradient(circle_at_right,rgba(168,85,247,0.06)_0%,transparent_60%)] blur-[90px] pointer-events-none" />
        </div>

        {/* 2. Floating Love Details (Background words) */}
        <AnimatePresence>
          {phase >= 1 && LOVE_DETAILS.map((item, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ 
                opacity: [0, 0.12, 0.12, 0],
                y: [0, -25, -50, -75]
              }}
              transition={{
                duration: 15,
                delay: item.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute font-cursive text-sm sm:text-base md:text-lg text-rose-300 pointer-events-none select-none z-[1] tracking-wide"
              style={{
                top: item.top,
                left: item.left,
                right: item.right
              }}
            >
              {item.text}
            </motion.span>
          ))}
        </AnimatePresence>

        {/* 3. Canvas Fireworks Rendering Engine */}
        <FireworksCanvas />

        {/* Ambient Glowing Orbs */}
        <div className="absolute top-[25%] left-[15%] w-[400px] h-[400px] bg-rose-950/12 rounded-full blur-[140px] pointer-events-none z-1" />
        <div className="absolute bottom-[25%] right-[15%] w-[350px] h-[350px] bg-indigo-950/10 rounded-full blur-[130px] pointer-events-none z-1" />

        {/* Floating Close Action Button */}
        <div className="absolute top-6 right-6 z-[999999]">
          <button
            onClick={onClose}
            className="glass-panel px-4 py-2.5 rounded-full border border-rose-500/20 text-rose-200 text-glow-red hover:text-white font-sans text-xs tracking-wider cursor-pointer shadow-[0_0_15px_rgba(244,114,182,0.12)] flex items-center gap-2 hover:border-rose-500/50 hover:scale-105 transition-all duration-300"
            title="Return to the love diary scroll"
          >
            <X className="w-4 h-4" />
            <span>Return to Diary</span>
          </button>
        </div>

        {/* 4. Top-Centered Cinematic Typography Hierarchy */}
        <div className="relative z-10 w-full flex-1 flex flex-col items-center justify-start pt-24 px-6 text-center select-text">
          <div className="max-w-2xl flex flex-col gap-5 sm:gap-7">
            
            {/* Top Small Quote */}
            <AnimatePresence>
              {phase >= 0 && (
                <motion.h2
                  key="line-1"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 0.7, y: 0 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="font-serif italic text-lg sm:text-2xl text-[#ffe4e6]/90 select-text text-glow-pink tracking-wider"
                >
                  "{quote1}"
                </motion.h2>
              )}
            </AnimatePresence>

            {/* Main Center Line (Emotional Hero text) */}
            <AnimatePresence>
              {phase >= 1 && (
                <motion.h1
                  key="line-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0,
                    scale: beatScale 
                  }}
                  transition={{ 
                    opacity: { duration: 1.8, ease: "easeOut" },
                    scale: { type: "spring", damping: 10, stiffness: 200 }
                  }}
                  className="font-serif font-extrabold select-text leading-tight tracking-wide text-3xl sm:text-4xl md:text-5xl lg:text-6xl shimmer-text"
                >
                  {quote2}
                </motion.h1>
              )}
            </AnimatePresence>

            {/* Bottom Love Line */}
            <AnimatePresence>
              {phase >= 2 && (
                <motion.div
                  key="line-3"
                  initial={{ opacity: 0, scale: 0.94, y: 10 }}
                  animate={{ 
                    opacity: 1, 
                    scale: beatScale,
                    y: 0 
                  }}
                  transition={{ 
                    opacity: { duration: 1.5 },
                    scale: { type: "spring", damping: 12, stiffness: 180 }
                  }}
                  className="mt-6 flex flex-col items-center"
                >
                  {/* Glowing Valentine Heart */}
                  <div className="p-4 rounded-full bg-rose-950/20 border border-rose-500/25 animate-heartbeat heartbeat-border-glow mb-4 shadow-[0_0_20px_rgba(244,114,182,0.15)]">
                    <Heart className="w-6 h-6 text-rose-400 fill-rose-400" />
                  </div>
                  
                  {/* Calligraphy Declaration */}
                  <h3 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-amber-200 text-glow-gold select-text leading-normal tracking-wide">
                    {loveDeclaration}
                  </h3>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

        {/* Click Interaction Tip */}
        <div className="absolute top-[52%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none select-none text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.45, 0.45, 0] }}
            transition={{ delay: 6.5, duration: 4.5, repeat: Infinity, repeatDelay: 12 }}
            className="flex items-center gap-1.5 text-zinc-500 text-xs tracking-[0.12em] font-medium"
          >
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Tap the night sky to launch custom fireworks! ❤️</span>
          </motion.div>
        </div>

        {/* 5. Bottom SVG Silhouette: Couple & Weeping Willow Tree Landscape */}
        <div className="relative w-full h-[220px] sm:h-[300px] pointer-events-none select-none z-20 flex justify-center items-end">
          
          {/* Edge shadow gradient above hill */}
          <div className="absolute bottom-0 w-full h-[55px] bg-[#020205]/95 blur-[2.5px]" />
          
          <svg viewBox="0 0 1000 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-w-5xl filter drop-shadow-[0_-5px_25px_rgba(2,2,6,0.95)]">
            <defs>
              <linearGradient id="hillGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#050308" />
                <stop offset="60%" stopColor="#010002" />
                <stop offset="100%" stopColor="#000000" />
              </linearGradient>
            </defs>

            {/* Sloping Silhouette Hill */}
            <path d="M0 300 Q150 220, 500 220 Q850 220, 1000 300 Z" fill="url(#hillGrad)" />

            {/* Couple Sitting Silhouette on center hill */}
            {/* Leaning girl & boy sitting together */}
            <path 
              d="M455 220 
                 C455 200, 462 175, 473 170 
                 C483 165, 492 178, 495 188 
                 C498 178, 506 165, 517 170 
                 C528 175, 535 200, 535 220 Z" 
              fill="#000000" 
            />
            {/* Heads leaning close */}
            <circle cx="482" cy="157" r="9.5" fill="#000000" />
            <circle cx="509" cy="157" r="9.5" fill="#000000" />
            {/* Neck connection */}
            <path d="M482 166 C488 168, 502 168, 509 166" stroke="#000000" strokeWidth="3" />

            {/* Tree Branch Silhouette elements on the left side of hill */}
            <g className="tree-sway-node">
              {/* Trunk & main branches */}
              <path d="M120 230 Q160 120, 240 60 Q260 45, 290 40 Q280 50, 260 62 M140 230 Q175 160, 205 130" stroke="#000" strokeWidth="8.5" strokeLinecap="round" />
              <path d="M220 75 Q260 85, 300 110" stroke="#000" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M190 120 Q160 90, 130 85" stroke="#000" strokeWidth="3.5" strokeLinecap="round" />

              {/* Foliage leaves blocks */}
              <path d="M240 60 C230 45, 200 50, 210 65 C220 80, 250 75, 240 60 Z" fill="#000" />
              <path d="M290 40 C280 25, 255 30, 265 45 C275 60, 300 55, 290 40 Z" fill="#000" />
              <path d="M300 110 C290 95, 270 100, 280 112 C290 125, 310 120, 300 110 Z" fill="#000" />

              {/* Detailed hanging weeping willow leaf vines swaying */}
              <path d="M290 40 Q315 90, 310 150" stroke="#000" strokeWidth="1.2" fill="none" strokeDasharray="6 3" />
              <path d="M260 62 Q285 110, 280 170" stroke="#000" strokeWidth="1.2" fill="none" strokeDasharray="5 3" />
              <path d="M240 60 Q255 105, 250 160" stroke="#000" strokeWidth="1.2" fill="none" strokeDasharray="6 2" />
              <path d="M220 75 Q235 125, 230 180" stroke="#000" strokeWidth="1.2" fill="none" strokeDasharray="5 2" />
              <path d="M205 130 Q220 180, 215 220" stroke="#000" strokeWidth="1.0" fill="none" strokeDasharray="4 2" />
              <path d="M190 120 Q200 160, 195 195" stroke="#000" strokeWidth="1.0" fill="none" strokeDasharray="4 3" />
              <path d="M130 85 Q120 120, 115 155" stroke="#000" strokeWidth="1.0" fill="none" strokeDasharray="5 2" />
            </g>

            {/* Grass & flower stalk silhouettes on the right */}
            <path d="M780 230 Q782 215, 788 208" stroke="#000" strokeWidth="2.2" />
            <path d="M780 230 Q775 220, 772 214" stroke="#000" strokeWidth="1.8" />
            <path d="M810 238 Q815 224, 822 218" stroke="#000" strokeWidth="2.0" />
            <path d="M830 242 Q828 226, 824 220" stroke="#000" strokeWidth="1.8" />
          </svg>
        </div>

      </motion.div>
    </AnimatePresence>
  );
}
