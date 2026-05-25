import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CONFIG } from '../config';

// ─── Rain & Fog Canvas (Before You) ──────────────────────────────────────────
function RainCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let id;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);

    const rainDrops = Array.from({ length: 65 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height - height,
      len: Math.random() * 15 + 10,
      speed: Math.random() * 4 + 8,
      opacity: Math.random() * 0.12 + 0.05
    }));

    const fogBlobs = Array.from({ length: 4 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.8,
      r: Math.random() * 90 + 60,
      vx: Math.random() * 0.15 + 0.05,
      opacity: Math.random() * 0.04 + 0.01
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Rain drops
      ctx.lineWidth = 1;
      rainDrops.forEach((d) => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(156, 163, 175, ${d.opacity})`;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + 0.8, d.y + d.len);
        ctx.stroke();

        d.y += d.speed;
        d.x += 0.2;

        if (d.y > height) {
          d.y = -d.len;
          d.x = Math.random() * width;
        }
      });

      // Fog drifting
      fogBlobs.forEach((f) => {
        ctx.beginPath();
        const grad = ctx.createRadialGradient(f.x, f.y, 10, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(100, 116, 139, ${f.opacity})`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();

        f.x += f.vx;
        if (f.x - f.r > width) {
          f.x = -f.r;
        }
      });

      id = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
}

// ─── Sunset & Butterfly Canvas (After You) ────────────────────────────────────
function SunsetCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let id;
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 35 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height + height,
      r: Math.random() * 2.5 + 1.2,
      speedY: Math.random() * 0.4 + 0.15,
      speedX: (Math.random() - 0.5) * 0.25,
      opacity: Math.random() * 0.25 + 0.08,
      type: Math.random() > 0.72 ? 1 : 0, // 0: glow circle, 1: glowing heart
      pulsePhase: Math.random() * Math.PI
    }));

    // Populate particles vertically on mount
    particles.forEach(p => {
      p.y = Math.random() * height;
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x += p.speedX;
        p.pulsePhase += 0.01;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }

        const currentOpacity = Math.max(0.02, p.opacity + Math.sin(p.pulsePhase) * 0.04);

        ctx.save();
        if (p.type === 0) {
          // Glow particle
          ctx.beginPath();
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.5);
          grad.addColorStop(0, `rgba(251, 146, 60, ${currentOpacity * 1.5})`); // orange
          grad.addColorStop(0.5, `rgba(244, 114, 182, ${currentOpacity * 0.5})`); // pink
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = grad;
          ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Floating heart
          ctx.translate(p.x, p.y);
          ctx.beginPath();
          const size = p.r * 2.6;
          ctx.moveTo(0, -size / 4);
          ctx.bezierCurveTo(-size / 2, -size * 3/4, -size, -size / 3, -size, size / 4);
          ctx.bezierCurveTo(-size, size * 3/4, -size / 4, size * 1.1, 0, size * 1.5);
          ctx.bezierCurveTo(size / 4, size * 1.1, size, size * 3/4, size, size / 4);
          ctx.bezierCurveTo(size, -size / 3, size / 2, -size * 3/4, 0, -size / 4);
          ctx.closePath();
          ctx.fillStyle = `rgba(244, 114, 182, ${currentOpacity})`;
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#f472b6';
          ctx.fill();
        }
        ctx.restore();
      });

      id = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
}

// ─── Main Component ──────────────────────────────────────────────────────────
export default function SplitMood() {
  const containerRef = useRef(null);
  
  // Track scroll progression over the height of this specific section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Sweeps the warm sunset side from right (0%) to left (100% full screen)
  const afterWidth = useTransform(scrollYProgress, [0.1, 0.85], ["0%", "100%"]);
  
  // Fades out the grayscale lonely side as the sunset takes over
  const beforeOpacity = useTransform(scrollYProgress, [0.2, 0.7], [1, 0]);
  
  // Soft scroll-linked scales for silhouettes
  const silhouetteScaleBefore = useTransform(scrollYProgress, [0, 0.5], [1, 0.96]);
  const silhouetteScaleAfter = useTransform(scrollYProgress, [0.3, 0.9], [0.96, 1.04]);

  const { before, after } = CONFIG.splitScreen;

  // New design tags
  const beforeWords = ["Overthinking", "Empty days", "Emotionally tired", "Just surviving", "No peace"];
  const afterWords = ["Comfort", "Safe place", "Happiness", "Warmth", "Future", "Healing"];

  return (
    <div ref={containerRef} id="before-after-section" className="relative h-[200vh] w-full bg-black">
      {/* Sticky full-screen viewport */}
      <div className="sticky top-0 h-screen w-full flex overflow-hidden z-10">

        {/* ─── LEFT SIDE: Before You (Darkness & Solitude) ───────────────────── */}
        <motion.div 
          className="absolute inset-0 w-full h-full bg-[#04040d] flex flex-col justify-center items-start pl-6 sm:pl-16 md:pl-28 pr-6 select-none overflow-hidden"
          style={{ opacity: beforeOpacity }}
        >
          {/* Rain canvas background overlay */}
          <RainCanvas />

          {/* Before Text block */}
          <div className="relative z-10 max-w-xs sm:max-w-md md:max-w-lg">
            <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.25em] text-zinc-600 font-bold block mb-1">
              {before.title}
            </span>
            <h2 
              className="font-serif font-bold mt-2 select-text leading-tight text-zinc-400"
              style={{ fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)' }}
            >
              Lost in silence...
            </h2>
            
            {/* Drifting Solitary words */}
            <div className="mt-6 flex flex-wrap gap-2.5 max-w-sm">
              {beforeWords.map((word, idx) => (
                <motion.span 
                  key={idx}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ repeat: Infinity, duration: 3 + idx * 0.4, ease: "easeInOut" }}
                  whileHover={{ scale: 1.05, borderColor: "rgba(147, 197, 253, 0.4)", color: "#93c5fd", boxShadow: "0 0 10px rgba(147, 197, 253, 0.15)" }}
                  className="px-3.5 py-1.5 rounded-full border border-zinc-800 text-xs sm:text-sm font-sans tracking-wide text-zinc-500 bg-zinc-900/10 cursor-default transition-all duration-300 select-none"
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Solitary silhouette drawing under a street lamp */}
          <motion.div 
            style={{ scale: silhouetteScaleBefore }}
            className="absolute right-[5%] sm:right-[8%] md:right-[12%] bottom-[6%] sm:bottom-[10%] w-40 h-52 sm:w-56 sm:h-72 md:w-80 md:h-[400px] opacity-25 pointer-events-none z-0"
          >
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter blur-[0.5px]">
              <defs>
                <linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fde047" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
              {/* Street Lamp post */}
              <line x1="25" y1="10" x2="25" y2="90" stroke="#3f3f46" strokeWidth="2" />
              <path d="M25 10 Q32 10, 32 18 Q32 22, 29 25" stroke="#3f3f46" strokeWidth="1.5" fill="none" />
              {/* Glow bulb */}
              <circle cx="29" cy="25" r="3.5" fill="#fde047" />
              {/* Soft light cone */}
              <polygon points="29,25 0,90 60,90" fill="url(#lampCone)" opacity="0.08" />

              {/* Solitary sitting silhouette illustration */}
              <path d="M42 90C42 90 45 85 47 78C49 71 46 65 44 62C42 59 38 57 35 54C32 51 30 47 30 41C30 35 34 30 40 30C46 30 50 35 50 41C50 44 48 48 47 51C46 54 50 57 53 59C56 61 60 64 63 68C66 72 69 79 69 85C69 88 68 90 68 90" stroke="#71717a" strokeWidth="2.5" strokeLinecap="round"/>
              <circle cx="40" cy="22" r="6" fill="#71717a" />
              <path d="M20 90H80" stroke="#71717a" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.div>
        </motion.div>


        {/* ─── RIGHT SIDE: After You (Sunset overlay wipe with overflow prevention) ─── */}
        <motion.div 
          className="absolute top-0 right-0 h-full overflow-hidden select-none z-20"
          style={{ width: afterWidth }}
        >
          {/* Static full-viewport content container to prevent text/layout squishing during horizontal wipe */}
          <div className="absolute right-0 top-0 w-screen h-full bg-gradient-to-l from-[#1e0520] via-[#09031c] to-[#03010b] flex flex-col justify-center items-end pr-6 sm:pr-16 md:pr-28 pl-6 overflow-hidden">
            
            {/* Sunset canvas particles background */}
            <SunsetCanvas />

            {/* Ambient glowing nebulas */}
            <div className="absolute top-[20%] right-[10%] w-[350px] h-[350px] bg-rose-950/15 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[20%] left-[10%] w-[300px] h-[300px] bg-indigo-950/10 rounded-full blur-[110px] pointer-events-none" />

            {/* After Text Block */}
            <div className="relative z-10 max-w-xs sm:max-w-md md:max-w-lg text-right">
              <span className="font-sans text-xs sm:text-sm uppercase tracking-[0.25em] text-rose-400 font-bold block mb-1">
                {after.title}
              </span>
              <h2 
                className="font-serif font-bold mt-2 select-text leading-tight text-rose-200 text-glow-pink"
                style={{ fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)' }}
              >
                You felt like peace.
              </h2>
              
              {/* Sunset glowing words */}
              <div className="mt-6 flex flex-wrap justify-end gap-2.5 max-w-sm ml-auto">
                {afterWords.map((word, idx) => (
                  <motion.span 
                    key={idx}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 3.5 + idx * 0.3, ease: "easeInOut" }}
                    whileHover={{ scale: 1.05, borderColor: "rgba(244, 114, 182, 0.4)", color: "#f472b6", boxShadow: "0 0 10px rgba(244, 114, 182, 0.2)" }}
                    className="px-3.5 py-1.5 rounded-full border border-rose-950 text-xs sm:text-sm font-sans tracking-wide text-rose-300 bg-rose-950/20 cursor-default transition-all duration-300 shadow-[0_0_10px_rgba(244,114,182,0.06)] select-none"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Couple silhouette standing under hanging glowing lights */}
            <motion.div 
              style={{ scale: silhouetteScaleAfter }}
              className="absolute left-[5%] sm:left-[8%] md:left-[12%] bottom-[6%] sm:bottom-[10%] w-40 h-52 sm:w-56 sm:h-72 md:w-80 md:h-[400px] opacity-45 pointer-events-none z-0"
            >
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-[0_0_12px_rgba(227,11,93,0.3)]">
                {/* Hanging fairy light bulbs above the couple */}
                <circle cx="35" cy="8" r="2" fill="#ffc233" />
                <line x1="35" y1="0" x2="35" y2="8" stroke="#f59e0b" strokeWidth="0.5" />
                
                <circle cx="50" cy="15" r="2.5" fill="#e30b5d" />
                <line x1="50" y1="0" x2="50" y2="15" stroke="#e30b5d" strokeWidth="0.5" />

                <circle cx="65" cy="10" r="2" fill="#ffc233" />
                <line x1="65" y1="0" x2="65" y2="10" stroke="#f59e0b" strokeWidth="0.5" />

                {/* Couple sitting next to each other silhouette */}
                <path d="M35 90C35 90 37 83 39 77C41 71 39 65 37 62C35 59 32 57 29 54C26 51 25 47 25 41C25 35 29 30 35 30C41 30 45 35 45 41C45 44 43 48 42 51C41 54 44 57 47 59" stroke="#fda4af" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M65 90C65 90 63 83 61 77C59 71 61 65 63 62C65 59 68 57 71 54C74 51 75 47 75 41C75 35 71 30 65 30C59 30 55 35 55 41C55 44 57 48 58 51C59 54 56 57 53 59" stroke="#fda4af" strokeWidth="2.5" strokeLinecap="round" />
                {/* Leaning into each other curves */}
                <path d="M47 59C50 60 50 60 53 59C56 58 60 62 62 67C64 72 66 79 66 85" stroke="#fda4af" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="35" cy="22" r="5.5" fill="#fda4af" />
                <circle cx="65" cy="22" r="5.5" fill="#fda4af" />
                {/* Holding hand connection indicator */}
                <path d="M45 72C48 74 52 74 55 72" stroke="#fda4af" strokeWidth="1.5" strokeDasharray="3 2" />
                <path d="M15 90H85" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </motion.div>
          </div>
        </motion.div>


      </div>
    </div>
  );
}
