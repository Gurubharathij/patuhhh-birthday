import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, AlertCircle } from 'lucide-react';
import { CONFIG } from '../config';

// Synthesize low-frequency heartbeat sound locally using Web Audio API
const playHeartbeat = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();

    // First thump (lub)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(55, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.15);

    gain1.gain.setValueAtTime(0, ctx.currentTime);
    gain1.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.02);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.15);

    // Second thump (dub) - offset by 0.18s
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(50, ctx.currentTime + 0.18);
    osc2.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 0.33);

    gain2.gain.setValueAtTime(0, ctx.currentTime + 0.18);
    gain2.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.2);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.33);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(ctx.currentTime + 0.18);
    osc2.stop(ctx.currentTime + 0.33);

    // Auto cleanup context
    setTimeout(() => {
      ctx.close();
    }, 450);
  } catch (e) {
    // Fail silently if audio blocked
  }
};

// Canvas Helper: Draw heart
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
  ctx.fillStyle = `rgba(244, 114, 182, ${opacity})`;
  ctx.shadowBlur = size * 1.5;
  ctx.shadowColor = '#f472b6';
  ctx.fill();
  ctx.restore();
};

// Canvas Helper: Draw star sparkle
const drawStar = (ctx, x, y, r, opacity) => {
  ctx.save();
  ctx.beginPath();
  ctx.translate(x, y);
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
  ctx.shadowBlur = r * 2.5;
  ctx.shadowColor = '#fff';
  ctx.fill();
  ctx.restore();
};

export default function SecretPassword({ onUnlock, isOpen, onClose }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const canvasRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const typingResetRef = useRef(null);
  const audioIntervalRef = useRef(null);

  // Keep interactive variables in a ref to feed into the 60fps canvas loop
  const interactionRef = useRef({
    isTyping: false,
    particlesToEmit: 0,
    buttonHovered: false,
    mouseX: 0,
    mouseY: 0,
    isUnlocked: false,
    hasBurst: false
  });

  const { errorMsg } = CONFIG.passwordScreen;

  // 1. Ambient Heartbeat Audio Loop
  useEffect(() => {
    if (isOpen && !isSuccess) {
      // Play initial heartbeat
      setTimeout(playHeartbeat, 600);

      // Repeat heartbeat every 1.6 seconds to mimic a calm living rate
      audioIntervalRef.current = setInterval(playHeartbeat, 1600);
    } else {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    }

    return () => {
      if (audioIntervalRef.current) clearInterval(audioIntervalRef.current);
    };
  }, [isOpen, isSuccess]);

  // 2. Interactive Canvas Animation Loop
  useEffect(() => {
    if (!isOpen) return;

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
    const maxAmbientParticles = 45;

    // Initialize ambient particles
    for (let i = 0; i < maxAmbientParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 7 + 3,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -Math.random() * 0.5 - 0.2,
        opacity: Math.random() * 0.3 + 0.1,
        type: Math.random() > 0.4 ? 'heart' : 'star',
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinklePhase: Math.random() * Math.PI
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Trigger celebration radial burst exactly once when unlocked
      if (interactionRef.current.isUnlocked && !interactionRef.current.hasBurst) {
        interactionRef.current.hasBurst = true;
        for (let k = 0; k < 120; k++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 9 + 4;
          particles.push({
            x: width / 2,
            y: height / 2,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 8 + 3,
            opacity: Math.random() * 0.85 + 0.15,
            type: Math.random() > 0.45 ? 'heart' : 'star',
            life: Math.random() * 80 + 50,
            maxLife: 130,
            friction: 0.965
          });
        }
      }

      // Trigger keyboard typing sparks radiating from the center card area
      if (interactionRef.current.particlesToEmit > 0) {
        const count = interactionRef.current.particlesToEmit;
        interactionRef.current.particlesToEmit = 0;
        for (let s = 0; s < count; s++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 3.5 + 1.5;
          particles.push({
            x: width / 2 + (Math.random() - 0.5) * 260,
            y: height / 2 + (Math.random() - 0.5) * 120,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 5 + 2,
            opacity: Math.random() * 0.75 + 0.25,
            type: 'star',
            life: Math.random() * 30 + 15,
            maxLife: 45,
            friction: 0.94
          });
        }
      }

      // Trigger button hover hearts following cursor position
      if (interactionRef.current.buttonHovered && Math.random() > 0.4) {
        const mx = interactionRef.current.mouseX || (width / 2);
        const my = interactionRef.current.mouseY || (height / 2 + 150);
        particles.push({
          x: mx + (Math.random() - 0.5) * 35,
          y: my + (Math.random() - 0.5) * 15,
          vx: (Math.random() - 0.5) * 1.2,
          vy: -Math.random() * 2.2 - 0.8,
          size: Math.random() * 5 + 2.5,
          opacity: Math.random() * 0.65 + 0.35,
          type: 'heart',
          life: Math.random() * 45 + 25,
          maxLife: 70,
          friction: 0.985
        });
      }

      // Update and draw all active particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Apply velocities & forces
        if (p.friction) {
          p.vx *= p.friction;
          p.vy *= p.friction;
        }
        p.x += p.vx;
        p.y += p.vy;

        // Life timers for custom burst particles
        if (p.life !== undefined) {
          p.life--;
          const lifeRatio = p.life / p.maxLife;
          const currentOpacity = p.opacity * lifeRatio;

          if (p.type === 'heart') {
            drawHeart(ctx, p.x, p.y, p.size, currentOpacity);
          } else {
            drawStar(ctx, p.x, p.y, p.size, currentOpacity);
          }

          if (p.life <= 0) {
            particles.splice(i, 1);
          }
        } else {
          // Standard ambient particles
          p.twinklePhase += p.twinkleSpeed;
          let currentOpacity = Math.max(0.05, p.opacity + Math.sin(p.twinklePhase) * 0.08);

          // Typing reactive velocity increase
          const speedMultiplier = interactionRef.current.isTyping ? 3.5 : 1.0;
          p.y += p.vy * (speedMultiplier - 1.0);

          if (p.type === 'heart') {
            drawHeart(ctx, p.x, p.y, p.size, currentOpacity);
          } else {
            drawStar(ctx, p.x, p.y, p.size, currentOpacity);
          }

          // Boundary wrapping
          if (p.y < -30) {
            p.y = height + 30;
            p.x = Math.random() * width;
          }
          if (p.x < -30 || p.x > width + 30) {
            p.vx = -p.vx;
          }
        }
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(false);

    const cleanInput = password.trim().toLowerCase();
    const targetPassword = CONFIG.secretPassword.trim().toLowerCase();
    const targetName = CONFIG.girlName.trim().toLowerCase();

    // Check if the user entered the correct password OR the girl's name
    if (cleanInput === targetPassword || cleanInput === targetName) {
      setIsSuccess(true);
      interactionRef.current.isUnlocked = true;
      playHeartbeat();

      setTimeout(() => {
        onUnlock();
      }, 1800); // Elegant delay to enjoy the magical heart burst
    } else {
      setError(true);
      setPassword("");
    }
  };

  const handleInputChange = (e) => {
    setPassword(e.target.value);
    
    // Set temporary typing states
    setIsTyping(true);
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => setIsTyping(false), 140);

    // Canvas triggers
    interactionRef.current.isTyping = true;
    interactionRef.current.particlesToEmit += 4;
    if (typingResetRef.current) clearTimeout(typingResetRef.current);
    typingResetRef.current = setTimeout(() => {
      interactionRef.current.isTyping = false;
    }, 450);

    // Reset error when user starts retyping
    if (error) setError(false);
  };

  const handleMouseMove = (e) => {
    interactionRef.current.mouseX = e.clientX;
    interactionRef.current.mouseY = e.clientY;
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1 }}
        onMouseMove={handleMouseMove}
        className="fixed inset-0 w-full h-full bg-gradient-to-br from-[#030107] via-[#090212] to-[#010003] select-none z-[99999] flex items-center justify-center p-6"
      >
        {/* Soft, reactive backdrop radial pink light */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,114,182,0.045)_0%,transparent_65%)] pointer-events-none z-0" />

        {/* Ambient Moving Glow Nebulae */}
        <div
          className={`absolute top-[20%] left-[20%] w-[380px] h-[380px] rounded-full blur-[140px] bg-rose-500/10 pointer-events-none transition-all duration-700 ease-out z-0 ${
            isTyping ? 'scale-115 opacity-80 bg-rose-400/15' : 'scale-100 opacity-40'
          }`}
        />
        <div
          className={`absolute bottom-[20%] right-[20%] w-[320px] h-[320px] rounded-full blur-[130px] bg-indigo-500/10 pointer-events-none transition-all duration-700 ease-out z-0 ${
            isTyping ? 'scale-115 opacity-80 bg-pink-400/15' : 'scale-100 opacity-40'
          }`}
        />

        {/* Interactive Floating Particle Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 font-sans text-xs tracking-[0.25em] text-zinc-500 hover:text-rose-300 font-bold uppercase transition-all duration-300 cursor-pointer z-40 bg-zinc-950/20 px-3.5 py-2 rounded-full border border-zinc-900/30 hover:border-rose-500/20 backdrop-blur-md"
        >
          Close
        </button>

        {/* Lock Screen Card Wrapper */}
        <motion.div
          initial={{ scale: 0.93, y: 30, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.93, y: 30, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 180, delay: 0.1 }}
          className="relative w-full max-w-md bg-zinc-950/35 border border-pink-500/10 rounded-3xl p-8 sm:p-12 text-center backdrop-blur-2xl shadow-[0_0_50px_rgba(244,114,182,0.03)] z-30"
        >
          {/* Glowing Padlock Icon */}
          <div className="flex justify-center mb-8">
            <motion.div
              animate={
                isSuccess
                  ? { scale: [1, 1.25, 1], rotate: [0, 360, 360], borderColor: 'rgba(244,114,182,0.8)' }
                  : { scale: isTyping ? 1.05 : 1 }
              }
              transition={{ duration: 0.85, ease: "easeInOut" }}
              className={`p-4 rounded-full border transition-all duration-500 ${
                isSuccess
                  ? 'bg-rose-950/30 border-rose-500 text-rose-300 shadow-[0_0_25px_rgba(244,114,182,0.4)]'
                  : 'bg-zinc-900/20 border-zinc-800/80 text-zinc-400/80 shadow-[0_0_15px_rgba(0,0,0,0.4)]'
              }`}
            >
              {isSuccess ? <Unlock className="w-6 h-6" /> : <Lock className="w-6 h-6 animate-pulse" />}
            </motion.div>
          </div>

          {/* Heading */}
          <motion.h2
            animate={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            className="font-cursive text-3xl sm:text-4xl text-rose-100 font-bold select-none text-glow-pink tracking-wide"
          >
            Enter my name ❤️
          </motion.h2>

          {/* Input Form */}
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-5">
            <div className="relative">
              <motion.input
                type="text"
                value={password}
                onChange={handleInputChange}
                disabled={isSuccess}
                className={`w-full bg-zinc-950/40 text-rose-200 border rounded-xl px-5 py-4 text-center font-sans text-base tracking-[0.2em] focus:outline-none transition-all duration-500 select-text ${
                  error
                    ? 'border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.25)] animate-pulse'
                    : isSuccess
                    ? 'border-rose-500/60 shadow-[0_0_25px_rgba(244,114,182,0.3)] text-rose-300'
                    : 'border-zinc-800/60 focus:border-rose-500/35 focus:shadow-[0_0_20px_rgba(244,114,182,0.15)]'
                }`}
                style={{ caretColor: '#f472b6' }}
                placeholder="Type here..."
                required
                autoFocus
              />
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center justify-center gap-2 text-rose-400 text-xs mt-1 font-sans font-medium"
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Glowing Submission Button */}
            <motion.button
              type="submit"
              disabled={isSuccess}
              onMouseEnter={() => {
                interactionRef.current.buttonHovered = true;
              }}
              onMouseLeave={() => {
                interactionRef.current.buttonHovered = false;
              }}
              animate={{
                scale: isSuccess ? 0.98 : [1, 1.018, 1]
              }}
              transition={{
                scale: isSuccess ? { duration: 0.3 } : { repeat: Infinity, duration: 2.2, ease: "easeInOut" }
              }}
              whileTap={{ scale: 0.97 }}
              className={`w-full py-4 rounded-xl font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.22em] cursor-pointer mt-4 transition-all duration-500 ${
                isSuccess
                  ? 'bg-rose-950/20 border border-rose-500/30 text-rose-300 shadow-[0_0_20px_rgba(244,114,182,0.25)]'
                  : 'bg-gradient-to-r from-rose-950/20 to-pink-950/20 hover:from-rose-900/35 hover:to-pink-900/35 border border-rose-500/25 hover:border-rose-500/50 text-rose-200 shadow-[0_0_15px_rgba(244,114,182,0.04)] hover:shadow-[0_0_25px_rgba(244,114,182,0.18)]'
              }`}
            >
              {isSuccess ? "Welcome to My World ✨" : "Unlock My World ✨"}
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
