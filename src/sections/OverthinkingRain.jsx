import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { MessageCircle, Heart } from 'lucide-react';
import RainOverlay from '../components/RainOverlay';
import { CONFIG } from '../config';

export default function OverthinkingRain() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.35, once: false });
  const [activeBubble, setActiveBubble] = useState(-1);
  const [showReveal, setShowReveal] = useState(false);

  const { questions, revealText, highlightText } = CONFIG.overthinking;

  // Pop up chat bubbles one-by-one when scrolled into view
  useEffect(() => {
    if (!isInView) {
      setActiveBubble(-1);
      setShowReveal(false);
      return;
    }

    let bubbleIndex = 0;
    const showNextBubble = () => {
      if (bubbleIndex < questions.length) {
        setActiveBubble(bubbleIndex);
        bubbleIndex++;
        setTimeout(showNextBubble, 1400); // 1.4s delay per bubble
      } else {
        // All bubbles shown, trigger final emotional reveal
        setTimeout(() => {
          setShowReveal(true);
        }, 1200);
      }
    };

    const startTimeout = setTimeout(showNextBubble, 600);
    return () => clearTimeout(startTimeout);
  }, [isInView, questions]);

  return (
    <section 
      ref={containerRef}
      className="relative w-full h-screen bg-neutral-950 flex flex-col items-center justify-center overflow-hidden px-6 select-none"
    >
      {/* 1. Custom 2D Canvas Rain Overlay */}
      {isInView && <RainOverlay />}

      {/* Background Soft Neon Light Orbs */}
      <div className="absolute top-[20%] left-[30%] w-[250px] h-[250px] bg-rose-950/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[30%] w-[300px] h-[300px] bg-zinc-900/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Rainy blurred window overlay (Glassmorphism pane) */}
      <div className="absolute inset-0 bg-neutral-950/70 backdrop-blur-[6px] -webkit-backdrop-blur-[6px] pointer-events-none z-[2]" />

      {/* Floating Anxious Chat Bubbles */}
      <div className="relative z-10 w-full max-w-lg flex flex-col gap-4 mb-8">
        <AnimatePresence>
          {questions.map((q, idx) => {
            const isVisible = idx <= activeBubble;
            if (!isVisible) return null;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30, y: 10, scale: 0.95 }}
                animate={{ 
                  opacity: showReveal ? 0.25 : 1, 
                  x: 0, 
                  y: 0, 
                  scale: 1 
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`flex items-start gap-3 p-3.5 rounded-2xl max-w-[85%] sm:max-w-[75%] border glass-panel shadow-md select-text ${
                  idx % 2 === 0 
                    ? 'self-start rounded-tl-none border-zinc-800/40 bg-zinc-950/65 text-zinc-300' 
                    : 'self-end rounded-tr-none border-rose-500/10 bg-rose-950/20 text-rose-200 shadow-[0_0_10px_rgba(227,11,93,0.05)]'
                }`}
              >
                <div className="p-1 rounded-full bg-zinc-900/50 border border-zinc-800">
                  <MessageCircle className={`w-3.5 h-3.5 ${idx % 2 === 0 ? 'text-zinc-500' : 'text-rose-400'}`} />
                </div>
                <p className="font-sans text-sm sm:text-base tracking-wide select-text">
                  {q}
                </p>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Final Cinematic Emotional Reveal Overlay */}
      <AnimatePresence>
        {showReveal && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute z-20 w-[90%] max-w-md"
          >
            <div className="glass-panel-heavy rounded-2xl px-6 py-10 sm:px-10 sm:py-12 border-rose-500/25 text-center box-glow-red select-none">
              {/* Pulsating heart badge */}
              <div className="flex justify-center mb-6">
                <div className="p-3 rounded-full bg-rose-950/45 border border-rose-500/35 animate-heartbeat box-glow-red">
                  <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
                </div>
              </div>

              {/* Reveal text */}
              <h3 className="font-serif italic text-lg sm:text-xl text-zinc-400 select-none">
                {revealText}
              </h3>

              {/* Calligraphy Tamil text */}
              <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-rose-300 text-glow-red mt-4 select-none leading-relaxed">
                {highlightText}
              </h2>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
