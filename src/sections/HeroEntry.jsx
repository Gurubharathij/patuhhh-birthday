import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { CONFIG } from '../config';

export default function HeroEntry({ onEnter }) {
  const canvasRef = useRef(null);
  const [phase, setPhase] = useState(0); // 0: Typewriter, 1: Reveal name & wishes
  const [typedText, setTypedText] = useState("");
  const [hoverHearts, setHoverHearts] = useState([]);
  const fullText = "One unexpected person... changed everything.";

  // 1. Canvas particles: stars, nebulae, floating glowing hearts, and mouse parallax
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

    // Mouse movement parallax values
    let mouseOffsetX = 0;
    let mouseOffsetY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX - window.innerWidth / 2) * 0.08;
      targetMouseY = (e.clientY - window.innerHeight / 2) * 0.08;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const particles = [];
    const maxParticles = 65;

    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height + height, // start below or scattered
        r: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.4 + 0.15,
        opacity: Math.random() * 0.45 + 0.1,
        // Particle types: 0: star, 1: neon blue heart, 2: pink heart
        type: Math.random() > 0.65 ? (Math.random() > 0.5 ? 1 : 2) : 0,
        heartSize: Math.random() * 10 + 6,
        rotate: Math.random() * Math.PI * 2,
        rotateSpeed: (Math.random() - 0.5) * 0.012,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: Math.random() * 0.015 + 0.005
      });
    }

    // Spread initial particles across vertical axis so it looks populated on mount
    particles.forEach(p => {
      p.y = Math.random() * height;
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Lerp mouse offsets for silky smooth camera transition
      mouseOffsetX += (targetMouseX - mouseOffsetX) * 0.05;
      mouseOffsetY += (targetMouseY - mouseOffsetY) * 0.05;

      ctx.save();
      ctx.translate(mouseOffsetX, mouseOffsetY);

      // Draw faint colorful galaxy glow nebulae directly on canvas
      const grad1 = ctx.createRadialGradient(width * 0.25, height * 0.35, 20, width * 0.25, height * 0.35, width * 0.7);
      grad1.addColorStop(0, 'rgba(49, 16, 120, 0.22)'); // deep violet
      grad1.addColorStop(0.5, 'rgba(10, 5, 45, 0.1)');
      grad1.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(-100, -100, width + 200, height + 200);

      const grad2 = ctx.createRadialGradient(width * 0.75, height * 0.65, 20, width * 0.75, height * 0.65, width * 0.6);
      grad2.addColorStop(0, 'rgba(139, 0, 80, 0.14)'); // pink glow nebulae
      grad2.addColorStop(0.5, 'rgba(30, 2, 45, 0.05)');
      grad2.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(-100, -100, width + 200, height + 200);

      // Draw particles
      for (let i = 0; i < maxParticles; i++) {
        const p = particles[i];
        p.y -= p.speed;
        p.driftPhase += p.driftSpeed;
        p.x += Math.sin(p.driftPhase) * 0.15;
        p.rotate += p.rotateSpeed;

        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }

        ctx.save();
        if (p.type === 0) {
          // Draw star
          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity + Math.sin(p.driftPhase) * 0.08})`;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Draw heart
          const isBlue = p.type === 1;
          const color = isBlue ? `rgba(147, 197, 253, ${p.opacity})` : `rgba(244, 143, 177, ${p.opacity})`;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotate);
          ctx.beginPath();
          const size = p.heartSize;
          ctx.moveTo(0, -size / 4);
          ctx.bezierCurveTo(-size / 2, -size * 3/4, -size, -size / 3, -size, size / 4);
          ctx.bezierCurveTo(-size, size * 3/4, -size / 4, size * 1.1, 0, size * 1.5);
          ctx.bezierCurveTo(size / 4, size * 1.1, size, size * 3/4, size, size / 4);
          ctx.bezierCurveTo(size, -size / 3, size / 2, -size * 3/4, 0, -size / 4);
          ctx.closePath();
          ctx.fillStyle = color;
          ctx.shadowBlur = 6;
          ctx.shadowColor = isBlue ? '#60a5fa' : '#f472b6';
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // 2. Typewriter Effect Logic
  useEffect(() => {
    let timer;
    const interval = setInterval(() => {
      setTypedText((prev) => {
        const next = fullText.slice(0, prev.length + 1);
        if (next.length === fullText.length) {
          clearInterval(interval);
          timer = setTimeout(() => {
            setPhase(1);
          }, 1500);
        }
        return next;
      });
    }, 85); // elegant typing cadence

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  const handleEntryClick = () => {
    // 1. Play global music
    if (window.startRomanticVibe) {
      window.startRomanticVibe();
    }
    
    // 2. Trigger parent enter event
    onEnter();

    // 3. Smooth scroll to next section (Before / After Split)
    const nextSection = document.getElementById('before-after-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleButtonMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Throttle heart spawn slightly (random chance)
    if (Math.random() < 0.28) {
      const newHeart = {
        id: Date.now() + Math.random(),
        x,
        y,
        size: Math.random() * 10 + 6,
        color: Math.random() > 0.5 ? '#93c5fd' : '#f48fe9', // neon blue or pink
        rotate: Math.random() * 40 - 20,
        dirX: (Math.random() - 0.5) * 35
      };
      setHoverHearts((prev) => [...prev.slice(-12), newHeart]);
    }
  };

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#030112] px-6 select-none z-[10]">
      {/* Background Floating Stars & Galaxy Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[11]" />

      {/* Background Soft Glow Orbs */}
      <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] bg-indigo-950/20 rounded-full blur-[130px] animate-glow-move pointer-events-none" />
      <div className="absolute bottom-[20%] right-[25%] w-[400px] h-[400px] bg-[#3a084c]/12 rounded-full blur-[140px] animate-glow-move pointer-events-none" style={{ animationDelay: '4s' }} />

      {/* Heartbeat Pulsating Silhouette in Background */}
      <div className="absolute flex items-center justify-center pointer-events-none z-[12]">
        <Heart 
          className="w-80 h-80 lg:w-[420px] lg:h-[420px] text-indigo-950/8 fill-indigo-950/3 animate-heartbeat-slow filter blur-[3px]" 
        />
      </div>

      {/* Center Cinematic Text Column */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-3xl">
        <AnimatePresence mode="wait">
          {phase === 0 ? (
            <motion.div
              key="typewriter-phase"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="text-indigo-200/80 font-serif italic text-lg sm:text-xl md:text-2xl h-10 tracking-widest text-glow-blue"
            >
              {typedText}
              <span className="w-1.5 h-5 bg-indigo-400 inline-block animate-pulse ml-1" />
            </motion.div>
          ) : (
            <motion.div
              key="reveal-phase"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {/* Romantic script label */}
              <motion.span 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="font-cursive text-5xl sm:text-6xl md:text-7xl text-pink-300 text-glow-pink select-none"
              >
                {CONFIG.hero.revealName}
              </motion.span>

              {/* Serif Birthday text */}
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="font-serif uppercase tracking-[0.25em] text-3xl sm:text-4xl md:text-6xl text-glow-blue text-blue-100 mt-4 font-bold"
              >
                {CONFIG.hero.birthdayWishes}
              </motion.h1>

              {/* Glowing glass button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(96, 165, 250, 0.45)" }}
                whileTap={{ scale: 0.98 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                onClick={handleEntryClick}
                onMouseMove={handleButtonMouseMove}
                className="glass-panel text-zinc-200 font-sans font-medium uppercase tracking-[0.15em] text-xs sm:text-sm px-9 py-4 rounded-full mt-12 cursor-pointer border-blue-500/25 hover:text-white transition-all select-none duration-300 shadow-[0_0_20px_rgba(96, 165, 250, 0.25)] flex items-center gap-2.5 relative overflow-visible pointer-events-auto"
              >
                {/* Floating Heart Burst Particles (within button coordinate system) */}
                <AnimatePresence>
                  {hoverHearts.map((heart) => (
                    <motion.span
                      key={heart.id}
                      initial={{ opacity: 1, y: heart.y, x: heart.x, scale: 0.6 }}
                      animate={{ opacity: 0, y: heart.y - 130, x: heart.x + heart.dirX, scale: 1.3, rotate: heart.rotate * 4 }}
                      transition={{ duration: 1.3, ease: "easeOut" }}
                      className="absolute pointer-events-none select-none text-sm z-30"
                      style={{ color: heart.color, top: 0, left: 0 }}
                    >
                      ♥
                    </motion.span>
                  ))}
                </AnimatePresence>

                <Sparkles className="w-4 h-4 text-blue-400 fill-blue-400/10" />
                Enter My World ✨
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
