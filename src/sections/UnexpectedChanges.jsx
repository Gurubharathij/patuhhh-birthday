import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Stars, Eye, Sparkles } from 'lucide-react';
import { CONFIG } from '../config';

export default function UnexpectedChanges() {
  const { title, floatingWords, cards } = CONFIG.changes;

  // Select icons dynamically based on card ID
  const getCardIcon = (id) => {
    const iconClass = "w-5 h-5 text-rose-400";
    switch (id) {
      case 1: // Patience
        return <Stars className={iconClass} />;
      case 2: // Care
        return <Heart className={iconClass} />;
      case 3: // Future
        return <Eye className={iconClass} />;
      case 4: // Better Me
        return <Sparkles className={iconClass} />;
      default:
        return <Sparkles className={iconClass} />;
    }
  };

  // Drifting word animation parameters
  const driftVariants = {
    animate1: {
      x: [0, 45, -20, 0],
      y: [0, -30, 25, 0],
      rotate: [0, 5, -5, 0],
      transition: { duration: 14, repeat: Infinity, ease: "easeInOut" }
    },
    animate2: {
      x: [0, -35, 30, 0],
      y: [0, 40, -30, 0],
      rotate: [0, -8, 8, 0],
      transition: { duration: 16, repeat: Infinity, ease: "easeInOut" }
    },
    animate3: {
      x: [0, 20, -40, 0],
      y: [0, -45, 15, 0],
      rotate: [0, 4, -4, 0],
      transition: { duration: 18, repeat: Infinity, ease: "easeInOut" }
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center py-20 px-6 sm:px-16 md:px-24 bg-gradient-to-b from-luxury-black via-luxury-dark to-luxury-black overflow-hidden select-none">
      
      {/* Drifting Handwritten Words in Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        {floatingWords.map((word, idx) => (
          <motion.span
            key={idx}
            variants={driftVariants}
            animate={`animate${(idx % 3) + 1}`}
            className="absolute font-cursive text-5xl sm:text-7xl text-rose-500 text-glow-red"
            style={{
              top: `${15 + idx * 18}%`,
              left: `${10 + (idx * 22) % 75}%`,
              animationDelay: `${idx * 1.5}s`
            }}
          >
            {word}
          </motion.span>
        ))}
      </div>

      {/* Floating background neon orbs */}
      <div className="absolute top-[30%] right-[10%] w-[200px] h-[200px] bg-rose-950/15 rounded-full blur-[90px] animate-glow-move pointer-events-none" />
      <div className="absolute bottom-[30%] left-[5%] w-[250px] h-[250px] bg-red-950/10 rounded-full blur-[100px] animate-glow-move pointer-events-none" style={{ animationDelay: '5s' }} />

      {/* Section Title Header */}
      <div className="relative text-center max-w-3xl mx-auto mb-16 z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl text-zinc-100 text-glow-red font-bold leading-tight"
        >
          {title}
        </motion.h2>
      </div>

      {/* 4 Cards Grid Layout */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 z-10 w-full max-w-7xl mx-auto">
        {cards.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: idx * 0.15 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative glass-panel rounded-2xl p-6 sm:p-7 border-rose-500/10 box-glow-red flex flex-col justify-between group hover:border-rose-500/35 transition-all duration-500"
          >
            {/* Top Row: Title + Icon */}
            <div>
              <div className="flex justify-between items-center pb-5 border-b border-rose-500/10">
                <h3 className="font-serif text-xl sm:text-2xl text-zinc-100 font-bold tracking-wide">
                  {card.title}
                </h3>
                <div className="p-2 rounded-lg bg-rose-950/25 border border-rose-500/20 group-hover:bg-rose-900/35 transition-all duration-300">
                  {getCardIcon(card.id)}
                </div>
              </div>

              {/* Center Row: Tamil handwritten romantic quote */}
              <div className="py-6 min-h-[90px] flex items-center justify-center">
                <p className="font-cursive text-2xl sm:text-3xl text-rose-300 text-glow-red text-center leading-normal select-text">
                  "{card.tamilQuote}"
                </p>
              </div>
            </div>

            {/* Bottom Row: English Translation description */}
            <div className="pt-4 border-t border-rose-500/5">
              <p className="font-sans text-xs text-zinc-400 group-hover:text-zinc-300 leading-relaxed transition-all duration-300">
                {card.englishTranslation}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
