import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronDown, Compass } from 'lucide-react';

const SECTIONS = [
  { id: 'home-section', label: 'Start' },
  { id: 'before-after-section', label: 'Before & After' },
  { id: 'scrapbook-section', label: 'Our Scrapbook' },
  { id: 'changes-section', label: 'Your Impact' },
  { id: 'letter-section', label: 'Secret Letter' },
  { id: 'overthinking-section', label: 'Overthinking' },
  { id: 'special-tags-section', label: "Why You're Special" },
  { id: 'counter-section', label: 'Our Timeline' },
  { id: 'ending-section', label: 'Anniversary Wishes' }
];

export default function Navigation({ isVisible }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // 1. Detect currently active section on scroll
  useEffect(() => {
    if (!isVisible) return;

    const handleScroll = () => {
      let currentIdx = 0;
      let minDistance = Infinity;

      SECTIONS.forEach((sec, idx) => {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // We measure distance from the top of the viewport
          const distance = Math.abs(rect.top);
          if (distance < minDistance) {
            minDistance = distance;
            currentIdx = idx;
          }
        }
      });

      setActiveIdx(currentIdx);
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isVisible]);

  // 2. Click outside dropdown to close it
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener('click', handleOutsideClick);
    }
    return () => window.removeEventListener('click', handleOutsideClick);
  }, [isOpen]);

  if (!isVisible) return null;

  const activeSection = SECTIONS[activeIdx];
  const hasPrevious = activeIdx > 0;

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const handlePrevious = () => {
    if (hasPrevious) {
      handleScrollTo(SECTIONS[activeIdx - 1].id);
    }
  };

  return (
    <div ref={menuRef} className="fixed top-6 left-6 z-[2147483640] select-none font-sans">
      <div className="flex items-center gap-2">
        {/* Previous page arrow button */}
        <AnimatePresence>
          {hasPrevious && (
            <motion.button
              initial={{ opacity: 0, x: -15, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -15, scale: 0.9 }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(244, 114, 182, 0.4)', color: '#f472b6' }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrevious}
              className="w-10 h-10 rounded-full glass-panel border-rose-500/15 flex items-center justify-center text-zinc-400 hover:text-white bg-zinc-950/35 backdrop-blur-md transition-colors duration-300 shadow-[0_0_15px_rgba(244,114,182,0.03)] cursor-pointer"
              title="Navigate to previous page"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Dropdown Menu Pill */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          {/* Main button pill */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(!isOpen);
            }}
            className="h-10 px-4 rounded-full glass-panel border-rose-500/15 flex items-center gap-2.5 bg-zinc-950/35 backdrop-blur-md text-zinc-300 hover:text-white hover:border-rose-500/30 transition-all duration-300 shadow-[0_0_15px_rgba(244,114,182,0.03)] cursor-pointer"
          >
            <Compass className="w-4 h-4 text-rose-400 animate-spin-slow" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-glow-pink">
              {activeSection?.label || 'Navigate'}
            </span>
            <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-rose-400' : ''}`} />
          </button>

          {/* Section dropdown links list */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 5, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="absolute left-0 w-52 bg-zinc-950/80 backdrop-blur-xl border border-rose-500/20 rounded-2xl p-2.5 shadow-[0_15px_35px_rgba(0,0,0,0.8),0_0_20px_rgba(244,114,182,0.15)] flex flex-col gap-1 mt-1.5"
              >
                {SECTIONS.map((sec, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={sec.id}
                      onClick={() => handleScrollTo(sec.id)}
                      className={`w-full text-left px-3.5 py-2 rounded-xl text-xs sm:text-sm tracking-wide font-medium transition-all duration-300 cursor-pointer flex items-center justify-between ${
                        isActive
                          ? 'bg-rose-500/15 text-rose-300 border border-rose-500/25 shadow-[0_0_10px_rgba(244,114,182,0.15)]'
                          : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60 border border-transparent'
                      }`}
                    >
                      <span>{sec.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="active-dot"
                          className="w-1.5 h-1.5 rounded-full bg-rose-400 shadow-[0_0_6px_rgba(244,114,182,0.8)]"
                        />
                      )}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
