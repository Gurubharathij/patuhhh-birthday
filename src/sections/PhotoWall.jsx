import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ZoomIn } from 'lucide-react';
import { CONFIG } from '../config';

export default function PhotoWall() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const { title, caption, memories } = CONFIG.photoWall;

  // Custom premium SVG illustrations representing romantic couple memories
  const renderVectorImage = (imageName) => {
    switch (imageName) {
      case 'couple_sunset':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="sunset" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="40%" stopColor="#e30b5d" />
                <stop offset="100%" stopColor="#1e0206" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#sunset)" />
            {/* Glowing Golden Sun */}
            <circle cx="200" cy="200" r="70" fill="#fef08a" opacity="0.35" className="animate-pulse" />
            <circle cx="200" cy="200" r="55" fill="#fde047" opacity="0.5" />
            {/* Couple Sitting Silhouette */}
            <path d="M150 300 C150 280, 160 250, 175 240 C190 230, 205 245, 215 255 C225 245, 240 230, 255 240 C270 250, 280 280, 280 300 Z" fill="#030303" />
            <circle cx="185" cy="210" r="10" fill="#030303" />
            <circle cx="245" cy="210" r="10" fill="#030303" />
            {/* Soft sunset bird silhouettes */}
            <path d="M50 80 Q55 75, 60 80 Q65 75, 70 80" stroke="#fecdd3" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <path d="M320 60 Q323 57, 326 60 Q329 57, 332 60" stroke="#fecdd3" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </svg>
        );
      case 'couple_cozy':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="cozy" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="50%" stopColor="#311042" />
                <stop offset="100%" stopColor="#090514" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#cozy)" />
            {/* Cozy window light */}
            <path d="M100 50 H300 V230 H100 Z" fill="#fef08a" opacity="0.08" />
            <line x1="200" y1="50" x2="200" y2="230" stroke="#fef08a" strokeWidth="1" opacity="0.15" />
            <line x1="100" y1="140" x2="300" y2="140" stroke="#fef08a" strokeWidth="1" opacity="0.15" />
            {/* Couple sitting near window silhouette */}
            <path d="M120 300 C120 250, 150 230, 180 235 C190 235, 195 240, 200 250 C205 240, 210 235, 220 235 C250 230, 280 250, 280 300 Z" fill="#030303" />
            <circle cx="160" cy="205" r="10" fill="#030303" />
            <circle cx="240" cy="205" r="10" fill="#030303" />
            {/* Coffee Steam */}
            <path d="M185 245 Q190 235, 185 230" stroke="#fda4af" strokeWidth="1.5" fill="none" opacity="0.6" className="animate-pulse" />
            <path d="M215 245 Q210 235, 215 230" stroke="#fda4af" strokeWidth="1.5" fill="none" opacity="0.6" className="animate-pulse" />
          </svg>
        );
      case 'couple_stargazing':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="galaxy" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#020005" />
                <stop offset="50%" stopColor="#1a0b2e" />
                <stop offset="100%" stopColor="#450a1d" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#galaxy)" />
            {/* Stars */}
            <circle cx="60" cy="50" r="1.5" fill="#ffffff" opacity="0.8" />
            <circle cx="140" cy="110" r="1" fill="#ffffff" opacity="0.9" />
            <circle cx="340" cy="70" r="2" fill="#ffffff" opacity="0.5" className="animate-pulse" />
            <circle cx="280" cy="140" r="1" fill="#ffffff" opacity="0.7" />
            <circle cx="90" cy="180" r="1.5" fill="#ffffff" opacity="0.6" />
            {/* Crescent moon couple silhouette */}
            <path d="M270 60 C210 60, 160 110, 160 170 C160 215, 185 250, 225 268 C215 250, 210 230, 210 210 C210 130, 275 80, 310 92 C298 72, 285 60, 270 60 Z" fill="#fef08a" opacity="0.75" />
            {/* Couple sitting on crescent moon edge silhouette */}
            <path d="M200 240 C190 220, 195 200, 205 195 C215 190, 222 205, 226 215 C230 205, 237 190, 247 195 C257 200, 262 220, 252 240 Z" fill="#030303" />
            <circle cx="210" cy="175" r="7" fill="#030303" />
            <circle cx="242" cy="175" r="7" fill="#030303" />
          </svg>
        );
      case 'couple_rain':
        return (
          <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
            <defs>
              <linearGradient id="rainy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#080710" />
                <stop offset="60%" stopColor="#111827" />
                <stop offset="100%" stopColor="#310a14" />
              </linearGradient>
            </defs>
            <rect width="400" height="300" fill="url(#rainy)" />
            {/* Glowing yellow street lamp */}
            <path d="M80 80 Q100 50, 120 80 Z" fill="#f59e0b" opacity="0.7" />
            <polygon points="80,80 30,300 170,300 120,80" fill="url(#streetLight)" fillOpacity="0.12" />
            <line x1="100" y1="10" x2="100" y2="80" stroke="#4b5563" strokeWidth="3" />
            {/* Rain Streaks */}
            <line x1="50" y1="100" x2="52" y2="120" stroke="#ffffff" opacity="0.1" strokeWidth="1" />
            <line x1="180" y1="60" x2="182" y2="80" stroke="#ffffff" opacity="0.08" strokeWidth="1" />
            <line x1="280" y1="150" x2="282" y2="170" stroke="#ffffff" opacity="0.1" strokeWidth="1" />
            <line x1="330" y1="90" x2="332" y2="110" stroke="#ffffff" opacity="0.05" strokeWidth="1" />
            {/* Couple sharing umbrella silhouette */}
            <path d="M230 300 C230 250, 250 230, 275 235 C282 235, 288 240, 292 248 C296 240, 302 235, 309 235 C334 230, 354 250, 354 300 Z" fill="#030303" />
            <circle cx="260" cy="205" r="9" fill="#030303" />
            <circle cx="320" cy="205" r="9" fill="#030303" />
            {/* Glowing Red Umbrella dome */}
            <path d="M220 200 C220 160, 360 160, 360 200 Q290 185, 220 200 Z" fill="#8b0016" stroke="#e30b5d" strokeWidth="1.5" className="animate-pulse" />
            <line x1="290" y1="185" x2="290" y2="245" stroke="#000000" strokeWidth="2.5" />
          </svg>
        );
      default:
        return (
          <div className="w-full h-full bg-zinc-950 flex items-center justify-center">
            <Heart className="w-12 h-12 text-rose-800 animate-pulse" />
          </div>
        );
    }
  };

  return (
    <section className="relative w-full min-h-screen bg-neutral-950 py-24 px-6 sm:px-12 md:px-24 flex flex-col justify-center items-center overflow-hidden select-none">
      
      {/* Background Fairy Lights */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-500/10 blur-[15px] animate-pulse"
            style={{
              width: `${Math.random() * 20 + 15}px`,
              height: `${Math.random() * 20 + 15}px`,
              top: `${Math.random() * 85 + 5}%`,
              left: `${Math.random() * 90 + 5}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: `${Math.random() * 2 + 2}s`
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="relative text-center max-w-2xl mb-16 z-10">
        <motion.span className="font-sans text-xs uppercase tracking-[0.25em] text-rose-500 font-bold">
          {caption}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl text-zinc-100 text-glow-red font-bold mt-3"
        >
          {title}
        </motion.h2>
      </div>

      {/* Polaroid Wall Grid layout with random rotations */}
      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {memories.map((memo, idx) => {
          // Scattered rotation parameters
          const initialRot = idx % 2 === 0 ? -3.5 + idx : 3.5 - idx;
          
          return (
            <motion.div
              key={memo.id}
              initial={{ opacity: 0, scale: 0.9, rotate: initialRot }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: initialRot > 0 ? 1 : -1,
                boxShadow: "0 20px 40px rgba(0,0,0,0.65), 0 0 15px rgba(227,11,93,0.15)"
              }}
              onClick={() => setSelectedPhoto(memo)}
              className="relative bg-zinc-100 rounded-[3px] p-4 pb-6 shadow-[0_10px_25px_rgba(0,0,0,0.5)] border border-stone-200/20 cursor-pointer group flex flex-col items-center select-none"
            >
              {/* Red Push Pin */}
              <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-600 rounded-full shadow-[0_3px_5px_rgba(0,0,0,0.4)] border border-red-700 z-20 flex items-center justify-center">
                {/* Pin shadow point */}
                <div className="w-1 h-1 bg-red-800 rounded-full" />
              </div>

              {/* Photo Slot */}
              <div className="w-full aspect-[4/3] bg-zinc-950 rounded-[2px] overflow-hidden border border-stone-300/30 relative">
                {renderVectorImage(memo.imageName)}
                
                {/* Hover overlay zoom hint */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ZoomIn className="w-6 h-6 text-white drop-shadow-[0_0_5px_rgba(0,0,0,0.5)]" />
                </div>
              </div>

              {/* Polaroid Footer Handwritten caption */}
              <div className="w-full pt-4 text-center">
                <span className="font-cursive text-xl sm:text-2xl text-stone-800 block line-clamp-1 select-none">
                  {memo.caption}
                </span>
                <span className="font-sans text-[9px] uppercase tracking-widest text-stone-500 font-bold block mt-1 select-none">
                  {memo.date}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* More memories label */}
      <div className="mt-16 z-10 text-center">
        <span className="font-cursive text-2xl text-rose-400 text-glow-red animate-pulse">
          Click any polaroid to take a closer look... ❤️
        </span>
      </div>

      {/* Enlarged Photo Modal Backdrop */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9999] flex items-center justify-center p-6 cursor-default"
            onClick={() => setSelectedPhoto(null)}
          >
            {/* Modal Body Polaroid Card */}
            <motion.div
              initial={{ scale: 0.9, y: 30, rotate: -2 }}
              animate={{ scale: 1, y: 0, rotate: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-lg bg-zinc-50 rounded-[4px] p-5 pb-8 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_20px_rgba(227,11,93,0.1)] border border-stone-200"
              onClick={(e) => e.stopPropagation()} // Prevent closing
            >
              {/* Pin at top */}
              <div className="absolute top-[-10px] left-1/2 transform -translate-x-1/2 w-4.5 h-4.5 bg-red-600 rounded-full shadow-[0_3px_5px_rgba(0,0,0,0.4)] border border-red-700 z-20" />

              {/* Close Button dot */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-zinc-200 hover:bg-rose-100 hover:text-rose-600 text-zinc-600 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Big Photo Slot */}
              <div className="w-full aspect-[4/3] bg-zinc-950 rounded-[2px] overflow-hidden border border-stone-300/40">
                {renderVectorImage(selectedPhoto.imageName)}
              </div>

              {/* Expanded Caption */}
              <div className="pt-6 text-center px-4">
                <p className="font-cursive text-3xl text-stone-900 leading-normal select-text">
                  "{selectedPhoto.caption}"
                </p>
                <span className="font-sans text-xs uppercase tracking-widest text-stone-500 font-bold block mt-3 select-none">
                  {selectedPhoto.date}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
