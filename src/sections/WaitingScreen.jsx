import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock } from 'lucide-react';

const CUTE_LINES = [
  "Some surprises deserve perfect timing ✨",
  "Just a few moments more… ❤️",
  "Tonight is yours."
];

// Helper to draw hearts on canvas
const drawHeart = (ctx, x, y, size, opacity) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, -size / 4);
  ctx.bezierCurveTo(-size / 2, -size * 3/4, -size, -size / 3, -size, size / 4);
  ctx.bezierCurveTo(-size, size * 3/4, -size / 4, size * 1.1, 0, size * 1.5);
  ctx.bezierCurveTo(size / 4, size * 1.1, size, size * 3/4, size, size / 4);
  ctx.bezierCurveTo(size, -size / 3, size / 2, -size * 3/4, 0, -size / 4);
  ctx.closePath();
  ctx.fillStyle = `rgba(227, 11, 93, ${opacity})`;
  ctx.fill();
  ctx.restore();
};

export default function WaitingScreen({ onUnlock }) {
  const canvasRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [lineIdx, setLineIdx] = useState(0);

  // Target: Today's midnight local time (May 26, 2026 12:00 AM)
  const targetTime = new Date(2026, 4, 26, 0, 0, 0).getTime();

  // 1. Live Countdown
  useEffect(() => {
    let interval;
    const updateCountdown = () => {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        clearInterval(interval);
        onUnlock();
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    };

    updateCountdown();
    interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [onUnlock]);

  // 2. Rotate Cute Lines
  useEffect(() => {
    const interval = setInterval(() => {
      setLineIdx((prev) => (prev + 1) % CUTE_LINES.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // 3. Floating Hearts & Particles Canvas Effect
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

    // Create heart-shaped particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: height + Math.random() * 100,
        size: Math.random() * 8 + 4,
        speedY: Math.random() * 0.8 + 0.3,
        speedX: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.4 + 0.1,
        fadeSpeed: 0.002,
        twinklePhase: Math.random() * Math.PI
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.twinklePhase += 0.01;

        // Oscillate opacity slightly for twinkle effect
        const currentOpacity = Math.max(0.05, p.opacity + Math.sin(p.twinklePhase) * 0.08);

        // Draw particle
        drawHeart(ctx, p.x, p.y, p.size, currentOpacity);

        // Wrap around boundaries
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
      });

      // Add a few sparkles (dots) as well
      ctx.fillStyle = 'rgba(255, 194, 51, 0.15)';
      for (let k = 0; k < 15; k++) {
        ctx.beginPath();
        const sx = Math.sin(k + Date.now() * 0.001) * width * 0.5 + width * 0.5;
        const sy = (Math.cos(k + Date.now() * 0.0005) * height * 0.5 + height * 0.5) % height;
        ctx.arc(sx, sy, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const pad = (num) => String(num).padStart(2, '0');

  return (
    <div className="fixed inset-0 w-full h-full bg-[#030205] z-[999999] flex flex-col items-center justify-center px-6 select-none overflow-hidden">
      {/* Dreamy ambient background glows */}
      <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] bg-rose-950/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] bg-indigo-950/15 rounded-full blur-[130px] pointer-events-none" />

      {/* Floating Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0" />

      {/* Waiting panel card */}
      <div className="relative z-10 max-w-xl text-center flex flex-col items-center">
        {/* Soft glowing lock icon */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            boxShadow: [
              "0 0 20px rgba(227, 11, 93, 0.15)",
              "0 0 35px rgba(227, 11, 93, 0.35)",
              "0 0 20px rgba(227, 11, 93, 0.15)"
            ]
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 rounded-full border border-rose-500/30 flex items-center justify-center text-rose-400 bg-rose-950/10 mb-8 box-glow-red"
        >
          <Lock className="w-6 h-6 animate-pulse" />
        </motion.div>

        {/* Center message */}
        <h1 className="font-cursive text-5xl sm:text-6xl text-rose-200 text-glow-red tracking-wide leading-normal">
          Patuhhhh… ❤️
        </h1>
        <p className="font-serif italic text-lg sm:text-xl text-zinc-300 mt-4 max-w-md leading-relaxed px-4">
          Your surprise is waiting for the perfect moment.
        </p>
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-rose-500/75 mt-2 font-bold">
          A little more time left before your world opens…
        </p>

        {/* Live Countdown Grid */}
        <div className="flex gap-4 sm:gap-6 mt-12 mb-10">
          {[
            { label: "Hours", value: pad(timeLeft.hours) },
            { label: "Minutes", value: pad(timeLeft.minutes) },
            { label: "Seconds", value: pad(timeLeft.seconds) }
          ].map((item, idx) => (
            <div
              key={idx}
              className="glass-panel border-rose-500/10 box-glow-red rounded-xl p-4 sm:p-5 min-w-[75px] sm:min-w-[100px]"
            >
              <span className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-rose-200 text-glow-red block">
                {item.value}
              </span>
              <span className="font-sans text-[9px] uppercase tracking-widest text-zinc-400 font-bold block mt-2">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Slow-rotating cute lines */}
        <div className="h-8 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={lineIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.65, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8 }}
              className="font-sans italic text-xs sm:text-sm text-zinc-400 tracking-wider text-center"
            >
              {CUTE_LINES[lineIdx]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
