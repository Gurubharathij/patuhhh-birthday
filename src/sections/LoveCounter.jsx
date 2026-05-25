import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CONFIG } from '../config';

export default function LoveCounter() {
  const [timeElapsed, setTimeElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    milliseconds: 0
  });

  const { title, bottomQuote } = CONFIG.counter;

  useEffect(() => {
    const anniversary = new Date(CONFIG.anniversaryDate).getTime();

    const updateTime = () => {
      const now = new Date().getTime();
      const diff = now - anniversary;

      if (diff <= 0) {
        setTimeElapsed({ days: 0, hours: 0, minutes: 0, seconds: 0, milliseconds: 0 });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      const milliseconds = Math.floor((diff % 1000) / 10); // Display double digits (00-99)

      setTimeElapsed({ days, hours, minutes, seconds, milliseconds });
    };

    // Run at high frequency (40ms) to animate milliseconds smoothly
    const interval = setInterval(updateTime, 40);
    return () => clearInterval(interval);
  }, []);

  // Formats digits with leading zeros
  const pad = (num, length = 2) => String(num).padStart(length, '0');

  // Digital countdown cards data
  const counterItems = [
    { label: "Days", value: pad(timeElapsed.days, 3) },
    { label: "Hours", value: pad(timeElapsed.hours) },
    { label: "Minutes", value: pad(timeElapsed.minutes) },
    { label: "Seconds", value: pad(timeElapsed.seconds) },
    { label: "Ms", value: pad(timeElapsed.milliseconds) }
  ];

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-luxury-black via-luxury-red to-luxury-black flex flex-col justify-center items-center py-24 px-6 overflow-hidden select-none">
      
      {/* Background drifting light shapes */}
      <div className="absolute top-[20%] right-[20%] w-[300px] h-[300px] bg-rose-950/10 rounded-full blur-[110px]" />
      <div className="absolute bottom-[20%] left-[20%] w-[250px] h-[250px] bg-red-950/10 rounded-full blur-[100px]" />

      {/* Header */}
      <div className="relative text-center max-w-2xl mb-16 z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl text-zinc-100 text-glow-red font-bold"
        >
          {title}
        </motion.h2>
      </div>

      {/* Counter Cards Grid */}
      <div className="relative z-10 flex flex-wrap justify-center gap-4 sm:gap-6 w-full max-w-5xl px-4">
        {counterItems.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.7 }}
            className={`glass-panel border-rose-500/10 box-glow-ruby rounded-2xl p-5 sm:p-7 min-w-[90px] sm:min-w-[140px] text-center ${
              item.label === 'Ms' ? 'opacity-70 border-rose-500/5' : ''
            }`}
          >
            {/* Dynamic animated counter number */}
            <span className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-rose-200 text-glow-red select-all">
              {item.value}
            </span>
            
            {/* Tag Label */}
            <span className="font-sans text-[10px] sm:text-xs uppercase tracking-widest text-zinc-400 font-bold block mt-3 select-none">
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom handwritten quote */}
      <div className="relative text-center mt-20 z-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.95 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1 }}
          className="font-cursive text-3xl sm:text-4xl text-rose-300 text-glow-red"
        >
          "{bottomQuote}"
        </motion.p>
      </div>

    </section>
  );
}
