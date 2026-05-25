import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';

// Common Utilities & Components
import CursorGlow from './components/CursorGlow';
import MusicController from './components/MusicController';
import Navigation from './components/Navigation';

// Narrative Storytelling Sections
import HeroEntry from './sections/HeroEntry';
import SplitMood from './sections/SplitMood';
import OurLittleWorld from './sections/OurLittleWorld';
import UnexpectedChanges from './sections/UnexpectedChanges';
import SecretLetter from './sections/SecretLetter';
import OverthinkingRain from './sections/OverthinkingRain';
import SpecialTags from './sections/SpecialTags';
import LoveCounter from './sections/LoveCounter';
import CinematicEnding from './sections/CinematicEnding';

// Overlays (Locked Sections)
import SecretPassword from './sections/SecretPassword';
import NightFireworks from './sections/NightFireworks';
import WaitingScreen from './sections/WaitingScreen';

import { CONFIG } from './config';

export default function App() {
  const [isLocked, setIsLocked] = useState(false);
  /* 
  // Lock until May 26, 2026 12:00 AM local time (Re-enable this before publishing)
  const [isLocked, setIsLocked] = useState(() => {
    return Date.now() < new Date(2026, 4, 26, 0, 0, 0).getTime();
  });
  */
  const [loading, setLoading] = useState(true);
  const [loaderStep, setLoaderStep] = useState(0);
  const [musicActive, setMusicActive] = useState(false);
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [isFireworksOpen, setIsFireworksOpen] = useState(false);

  // 1. Multi-Stage Cinematic Preloader
  useEffect(() => {
    const steps = [
      { delay: 3000, action: () => setLoaderStep(1) }, // From stranger...
      { delay: 4500, action: () => setLoaderStep(2) }, // To home...
      { delay: 6000, action: () => setLoading(false) }  // Reveal website
    ];

    steps.forEach((step) => {
      setTimeout(step.action, step.delay);
    });
  }, []);

  // 1.5 Autoplay background music trigger as soon as the website is unlocked (during preloader)
  useEffect(() => {
    if (!isLocked) {
      const timer = setTimeout(() => {
        if (window.enableAutoplay) {
          window.enableAutoplay();
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLocked]);

  // 2. Initialize Lenis Smooth Scroll Engine
  useEffect(() => {
    if (loading) return;

    // Standard buttery smooth easing configuration
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  const handleEnterWorld = () => {
    setMusicActive(true);
  };

  const handleOpenPassword = () => {
    setIsPasswordOpen(true);
  };

  const handleUnlockVibe = () => {
    setIsPasswordOpen(false);
    setIsFireworksOpen(true);
  };

  return (
    <AnimatePresence mode="wait">
      {isLocked ? (
        <motion.div
          key="waiting-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="w-full h-full"
        >
          <WaitingScreen onUnlock={() => {
            setIsLocked(false);
          }} />
        </motion.div>
      ) : (
        <motion.div
          key="main-experience"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="w-full min-h-screen"
        >
          {/* 1. High-End Cinematic Preloader Screen */}
          <AnimatePresence>
            {loading && (
              <motion.div
                key="preloader"
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="fixed inset-0 w-full h-full bg-black z-[999999] flex flex-col items-center justify-center select-none"
              >
                {/* Spinning ruby ring indicator (hidden during instruction phase) */}
                {loaderStep > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-12 h-12 rounded-full border-t-2 border-r-2 border-rose-500 animate-spin mb-8 shadow-[0_0_10px_#e30b5d]"
                  />
                )}

                <div className="h-20 text-center flex items-center justify-center px-6">
                  <AnimatePresence mode="wait">
                    {loaderStep === 0 && (
                      <motion.div
                        key="step-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.85 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col items-center gap-2 max-w-md"
                      >
                        <span className="font-serif italic text-sm sm:text-base tracking-[0.12em] text-zinc-400 text-center leading-relaxed">
                          For the best experience, please enter full screen and play the music once you enter the world... ✨
                        </span>
                      </motion.div>
                    )}
                    {loaderStep === 1 && (
                      <motion.span
                        key="step-1"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 0.9, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.6 }}
                        className="font-cursive text-4xl text-rose-300 text-glow-red"
                      >
                        From Stranger...
                      </motion.span>
                    )}
                    {loaderStep === 2 && (
                      <motion.span
                        key="step-2"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.6 }}
                        className="font-cursive text-5xl text-rose-200 text-glow-red"
                      >
                        To Home ❤️
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Experience Layout */}
          {!loading && (
            <div className="relative w-full bg-luxury-black text-zinc-100 min-h-screen">
              
              {/* Desktop Custom Trail Cursor Glow */}
              <CursorGlow />

              {/* Subtle global heartbeat watermark in background */}
              <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[80] overflow-hidden select-none">
                <span className="font-cursive text-[18vw] sm:text-[14vw] md:text-[12vw] text-rose-500 animate-heartbeat-slow tracking-wider text-center" style={{ opacity: 0.012 }}>
                  Patuhhhh
                </span>
              </div>

              {/* Floating Audio Controller */}
              <MusicController isUnlocked={isFireworksOpen} />

              {/* Floating Navigation Menu at Top Left */}
              <Navigation isVisible={!loading && musicActive} />

              {/* STORYTELLING SECTIONS */}
              <div id="home-section">
                <HeroEntry onEnter={handleEnterWorld} />
              </div>
              
              <div id="before-after-section">
                <SplitMood />
              </div>
              
              <div id="scrapbook-section">
                <OurLittleWorld />
              </div>
              
              <div id="changes-section">
                <UnexpectedChanges />
              </div>
              
              <div id="letter-section">
                <SecretLetter />
              </div>
              
              <div id="overthinking-section">
                <OverthinkingRain />
              </div>
              
              <div id="special-tags-section">
                <SpecialTags />
              </div>
              
              <div id="counter-section">
                <LoveCounter />
              </div>
              
              <div id="ending-section">
                <CinematicEnding onActionClick={handleOpenPassword} />
              </div>

              {/* Section 11: Floating Password Validator Overlay */}
              <SecretPassword 
                isOpen={isPasswordOpen}
                onClose={() => setIsPasswordOpen(false)}
                onUnlock={handleUnlockVibe}
              />

              {/* Section 12: Night Fireworks Finale Overlay */}
              <NightFireworks 
                isOpen={isFireworksOpen}
                onClose={() => setIsFireworksOpen(false)}
              />

            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
