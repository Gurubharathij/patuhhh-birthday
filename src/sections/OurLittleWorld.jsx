import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { X, Heart, ZoomIn } from 'lucide-react';

// ─── Photo data with real uploaded images ───────────────────────────────────
const PHOTOS = [
  {
    id: 1,
    src: '/photos/patu_1.jpg',
    caption: 'i love you patuhhhh',
    emotion: 'The way you look back… like the whole world paused. I love you, Patuhhhh.',
    rotate: '-6deg',
    floatDelay: 0,
    size: 'tall',
  },
  {
    id: 2,
    src: '/photos/patu_2.jpg',
    caption: 'comfort',
    emotion: 'A red rose in her hair. She was already a poem.',
    rotate: '4deg',
    floatDelay: 0.8,
    size: 'square',
  },
  {
    id: 3,
    src: '/photos/patu_3.jpg',
    caption: 'forever feeling',
    emotion: 'Golden light, henna hands, and a smile that heals everything.',
    rotate: '-3deg',
    floatDelay: 1.4,
    size: 'tall',
  },
  {
    id: 4,
    src: '/photos/patu_4.jpg',
    caption: 'home',
    emotion: 'Daisies in her hands. Wildflowers always find the sun.',
    rotate: '5deg',
    floatDelay: 0.4,
    size: 'square',
  },
  {
    id: 5,
    src: '/photos/patu_5.jpg',
    caption: 'safe place',
    emotion: 'White saree, pink flowers, and a beauty that stays.',
    rotate: '-4deg',
    floatDelay: 1.1,
    size: 'tall',
  },
  {
    id: 6,
    src: '/photos/patu_6.jpg',
    caption: 'gentle smile',
    emotion: 'Looking away, but always close to my thoughts.',
    rotate: '-5deg',
    floatDelay: 0.6,
    size: 'tall',
  },
  {
    id: 7,
    src: '/photos/patu_7.jpg',
    caption: 'traditional grace',
    emotion: 'Jasmine in your hair, and a warmth that stays forever.',
    rotate: '3deg',
    floatDelay: 1.2,
    size: 'tall',
  },
  {
    id: 8,
    src: '/photos/patu_8.jpg',
    caption: 'magical moments',
    emotion: 'A fairytale come to life... you in a sea of blue and butterflies.',
    rotate: '-4deg',
    floatDelay: 0.9,
    size: 'tall',
  },
  {
    id: 9,
    src: '/photos/patu_9.jpg',
    caption: 'our story',
    emotion: 'Your name, our story, written with love and a heart.',
    rotate: '4deg',
    floatDelay: 1.5,
    size: 'tall',
  },
  {
    id: 10,
    src: '/photos/patu_10.jpg',
    caption: 'everyday beautiful',
    emotion: 'The simplest moments with you are my absolute favorite.',
    rotate: '-3deg',
    floatDelay: 0.2,
    size: 'tall',
  },
  {
    id: 11,
    src: '/photos/couple_1.jpg',
    caption: 'safest embrace',
    emotion: 'Wrapped in your arms, the rest of the world just disappears.',
    rotate: '4deg',
    floatDelay: 0.5,
    size: 'tall',
  },
  {
    id: 12,
    src: '/photos/couple_2.jpg',
    caption: 'pure happiness',
    emotion: 'A gentle kiss, a million unsaid feelings of love.',
    rotate: '-3deg',
    floatDelay: 1.1,
    size: 'square',
  },
  {
    id: 13,
    src: '/photos/couple_3.jpg',
    caption: 'by your side',
    emotion: 'Two paths that crossed, now walking side by side forever.',
    rotate: '5deg',
    floatDelay: 0.7,
    size: 'tall',
  },
  {
    id: 14,
    src: '/photos/couple_4.jpg',
    caption: 'celebrating us',
    emotion: 'Under the neon glow, holding onto balloons and your hand.',
    rotate: '-4deg',
    floatDelay: 1.3,
    size: 'tall',
  },
];

// ─── Floating emotional words ────────────────────────────────────────────────
const FLOATING_WORDS = [
  { text: 'my peace', x: '8%',  y: '18%', delay: 0   },
  { text: 'comfort',  x: '78%', y: '12%', delay: 1.2 },
  { text: 'safe place', x: '5%', y: '55%', delay: 2.1 },
  { text: 'home',     x: '85%', y: '60%', delay: 0.7 },
  { text: 'favorite person', x: '42%', y: '6%', delay: 1.6 },
  { text: 'forever feeling', x: '70%', y: '82%', delay: 0.3 },
  { text: 'you feel like peace', x: '10%', y: '88%', delay: 2.5 },
];

// ─── Canvas particle emitter ─────────────────────────────────────────────────
function ParticleCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let id;
    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.4,
      vy: -(Math.random() * 0.35 + 0.08),
      vx: (Math.random() - 0.5) * 0.2,
      op: Math.random() * 0.45 + 0.1,
      tw: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.phase += p.tw;
        p.op = 0.12 + 0.35 * Math.abs(Math.sin(p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(227,11,93,${p.op})`;
        ctx.fill();
        p.y += p.vy;
        p.x += p.vx;
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      });
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none z-0" />;
}

// ─── Fairy light string component ───────────────────────────────────────────
function FairyLights() {
  const lights = Array.from({ length: 18 }, (_, i) => ({
    left: `${(i / 17) * 100}%`,
    delay: i * 0.18,
    color: i % 3 === 0 ? '#ffc233' : i % 3 === 1 ? '#e30b5d' : '#fda4af',
  }));
  return (
    <div className="absolute top-0 left-0 w-full h-10 pointer-events-none z-[2] overflow-hidden">
      {/* String */}
      <svg className="absolute top-4 left-0 w-full h-8" viewBox="0 0 1000 30" preserveAspectRatio="none">
        <path d="M0 15 Q125 5, 250 15 Q375 25, 500 15 Q625 5, 750 15 Q875 25, 1000 15"
          stroke="rgba(255,200,100,0.2)" strokeWidth="1" fill="none" />
      </svg>
      {lights.map((l, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2.5 rounded-full top-3"
          style={{ left: l.left, background: l.color, boxShadow: `0 0 6px ${l.color}, 0 0 12px ${l.color}` }}
          animate={{ opacity: [0.4, 1, 0.5, 0.9, 0.4] }}
          transition={{ duration: 2.2, delay: l.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}

// ─── Single polaroid card ────────────────────────────────────────────────────
function PolaroidCard({ photo, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const floatY = [0, -10, 4, -6, 0];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, rotate: photo.rotate, scale: 0.88 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.9, delay: index * 0.13, ease: [0.23, 1, 0.32, 1] }}
      className="relative cursor-pointer select-none"
      style={{ zIndex: hovered ? 30 : 10 + index }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(photo)}
    >
      <motion.div
        animate={{
          y: floatY,
          rotate: hovered ? '0deg' : photo.rotate,
          scale: hovered ? 1.07 : 1,
          boxShadow: hovered
            ? '0 30px 60px rgba(0,0,0,0.7), 0 0 30px rgba(227,11,93,0.35)'
            : '0 12px 30px rgba(0,0,0,0.55), 0 0 10px rgba(227,11,93,0.08)',
        }}
        transition={{
          y: { duration: 4.5 + photo.floatDelay, repeat: Infinity, ease: 'easeInOut', delay: photo.floatDelay },
          rotate: { duration: 0.4 },
          scale:  { duration: 0.4 },
          boxShadow: { duration: 0.4 },
        }}
        className="bg-[#f8f2e8] rounded-[3px] p-3 pb-10 flex flex-col gap-0 relative overflow-hidden"
        style={{ width: photo.size === 'tall' ? '190px' : '200px' }}
      >
        {/* Cinematic grain overlay */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Photo frame */}
        <div className={`w-full overflow-hidden rounded-[1px] bg-zinc-900 relative ${
          photo.size === 'tall' ? 'h-[240px]' : 'h-[185px]'
        }`}>
          <motion.img
            src={photo.src}
            alt={photo.caption}
            className="w-full h-full object-cover object-top"
            animate={{ scale: hovered ? 1.06 : 1 }}
            transition={{ duration: 0.5 }}
            loading="lazy"
          />
          {/* Warm amber cinematic overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-transparent pointer-events-none" />

          {/* Hover zoom hint */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-black/25 flex items-center justify-center"
          >
            <ZoomIn className="w-6 h-6 text-white drop-shadow-[0_0_6px_rgba(0,0,0,0.8)]" />
          </motion.div>
        </div>

        {/* Handwritten caption fades in on hover */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0.65, y: hovered ? 0 : 3 }}
          transition={{ duration: 0.35 }}
          className="absolute bottom-2 left-0 right-0 text-center"
        >
          <span className="font-cursive text-lg text-stone-800 select-none">{photo.caption}</span>
        </motion.div>

        {/* Subtle red glow edge on hover */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-[3px] pointer-events-none"
          style={{ boxShadow: 'inset 0 0 18px rgba(227,11,93,0.12)' }}
        />
      </motion.div>
    </motion.div>
  );
}

// ─── Fullscreen cinematic popup ───────────────────────────────────────────────
function PhotoPopup({ photo, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-10"
      onClick={onClose}
    >
      {/* Blurred cinematic backdrop */}
      <div className="absolute inset-0 bg-black/92 backdrop-blur-2xl" />

      {/* Ambient glow behind photo */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-rose-950/20 blur-[120px] pointer-events-none" />

      {/* Close button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        onClick={onClose}
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full glass-panel border-rose-500/25 flex items-center justify-center text-zinc-300 hover:text-white hover:border-rose-500/50 transition-all duration-300 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </motion.button>

      {/* The polaroid popup card */}
      <motion.div
        initial={{ scale: 0.82, y: 40, rotate: -3 }}
        animate={{ scale: 1, y: 0, rotate: 0 }}
        exit={{ scale: 0.85, y: 30, opacity: 0 }}
        transition={{ type: 'spring', damping: 22, stiffness: 180 }}
        className="relative z-10 bg-[#f8f2e8] rounded-[4px] p-4 pb-12 shadow-[0_40px_100px_rgba(0,0,0,0.85),0_0_40px_rgba(227,11,93,0.2)] max-w-sm w-full select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Grain texture */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none rounded-[4px]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Photo */}
        <div className="w-full max-h-[60vh] overflow-hidden rounded-[1px] relative">
          <motion.img
            src={photo.src}
            alt={photo.caption}
            className="w-full h-full object-cover"
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Caption block */}
        <div className="absolute bottom-3 left-0 right-0 text-center flex flex-col items-center gap-1">
          <span className="font-cursive text-2xl text-stone-700">{photo.caption}</span>
          <span className="font-sans text-[10px] uppercase tracking-widest text-stone-400 font-bold px-4 leading-snug">
            {photo.emotion}
          </span>
        </div>

        {/* Inset glow */}
        <div className="absolute inset-0 rounded-[4px] pointer-events-none"
          style={{ boxShadow: 'inset 0 0 25px rgba(227,11,93,0.08)' }} />
      </motion.div>

      {/* Tap to close hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-6 left-0 right-0 text-center font-sans text-xs text-zinc-500 tracking-widest uppercase select-none"
      >
        tap anywhere to close
      </motion.p>
    </motion.div>
  );
}

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function OurLittleWorld() {
  const [selected, setSelected] = useState(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-120px' });

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden py-24 px-4 sm:px-10 select-none"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, #1a0206 0%, #060101 55%, #030303 100%)' }}
    >
      {/* Canvas particles */}
      <ParticleCanvas />

      {/* Fairy lights at top */}
      <FairyLights />

      {/* Floating handwritten emotional words */}
      {FLOATING_WORDS.map((w, i) => (
        <motion.span
          key={i}
          className="absolute font-cursive text-xl sm:text-2xl text-rose-500/20 pointer-events-none select-none z-[1]"
          style={{ left: w.x, top: w.y }}
          animate={{ y: [0, -8, 4, -5, 0], opacity: [0.15, 0.28, 0.15] }}
          transition={{ duration: 7 + i, delay: w.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          {w.text}
        </motion.span>
      ))}

      {/* Soft background glow orbs */}
      <div className="absolute top-[25%] left-[10%] w-[280px] h-[280px] bg-rose-950/12 rounded-full blur-[110px] pointer-events-none z-0" />
      <div className="absolute bottom-[20%] right-[8%] w-[320px] h-[320px] bg-red-950/10 rounded-full blur-[130px] pointer-events-none z-0 animate-glow-move" />
      <div className="absolute top-[55%] left-[45%] w-[200px] h-[200px] bg-amber-950/8 rounded-full blur-[90px] pointer-events-none z-0" />

      {/* ── Section Header ───────────────────────────────────────────────── */}
      <div className="relative z-10 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-rose-500/40" />
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-heartbeat" />
            <span className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-rose-500/40" />
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-zinc-100 text-glow-red font-bold leading-tight">
            Our Little World ❤️
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 0.65 } : {}}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-cursive text-2xl sm:text-3xl text-rose-300 mt-4"
          >
            Every photo feels like a memory I never want to lose.
          </motion.p>
        </motion.div>
      </div>

      {/* ── Masonry-style floating polaroid layout ────────────────────────── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto">

        {/* Row 1: photos 1, 2, 3 */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 mb-10 sm:mb-16 items-end">
          {PHOTOS.slice(0, 3).map((p, i) => (
            <PolaroidCard key={p.id} photo={p} index={i} onClick={setSelected} />
          ))}
        </div>

        {/* Floating emotional divider text 1 */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center mb-10 sm:mb-16 relative z-10"
        >
          <span className="font-cursive text-3xl sm:text-4xl text-rose-400/60 text-glow-red">
            favorite person
          </span>
        </motion.div>

        {/* Row 2: photos 4, 5, 6, 7 */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 mb-10 sm:mb-16 items-end">
          {PHOTOS.slice(3, 7).map((p, i) => (
            <PolaroidCard key={p.id} photo={p} index={i + 3} onClick={setSelected} />
          ))}
        </div>

        {/* Floating emotional divider text 2 */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center mb-10 sm:mb-16 relative z-10"
        >
          <span className="font-cursive text-3xl sm:text-4xl text-rose-400/60 text-glow-red">
            holding you close
          </span>
        </motion.div>

        {/* Row 3: photos 8, 9, 10, 11 */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 mb-10 sm:mb-16 items-end">
          {PHOTOS.slice(7, 11).map((p, i) => (
            <PolaroidCard key={p.id} photo={p} index={i + 7} onClick={setSelected} />
          ))}
        </div>

        {/* Floating emotional divider text 3 */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="text-center mb-10 sm:mb-16 relative z-10"
        >
          <span className="font-cursive text-3xl sm:text-4xl text-rose-400/60 text-glow-red">
            our safest space
          </span>
        </motion.div>

        {/* Row 4: photos 12, 13, 14 */}
        <div className="flex flex-wrap justify-center gap-8 sm:gap-12 items-end">
          {PHOTOS.slice(11).map((p, i) => (
            <PolaroidCard key={p.id} photo={p} index={i + 11} onClick={setSelected} />
          ))}
        </div>
      </div>

      {/* ── Bottom handwritten quote ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1.2 }}
        className="relative z-10 text-center mt-20"
      >
        <p className="font-cursive text-3xl sm:text-4xl text-rose-300 text-glow-red">
          "You feel like peace."
        </p>
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-zinc-500 mt-3 font-bold">
          — every single time ❤️
        </p>
      </motion.div>

      {/* ── Fullscreen popup overlay ──────────────────────────────────────── */}
      <AnimatePresence>
        {selected && (
          <PhotoPopup photo={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
