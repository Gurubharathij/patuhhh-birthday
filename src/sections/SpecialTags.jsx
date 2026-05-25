import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { CONFIG } from '../config';

export default function SpecialTags() {
  const canvasRef = useRef(null);
  const { title, bottomLine, tags } = CONFIG.whySpecial;

  // 1. Canvas Floating Hearts Emitter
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

    const hearts = [];
    const maxHearts = 35;

    for (let i = 0; i < maxHearts; i++) {
      hearts.push({
        x: Math.random() * width,
        y: Math.random() * height + height, // start offscreen bottom
        size: Math.random() * 8 + 4,
        speed: Math.random() * 0.8 + 0.3,
        opacity: Math.random() * 0.3 + 0.1,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayRange: Math.random() * 20 + 10,
        angle: Math.random() * Math.PI
      });
    }

    const drawHeart = (ctx, x, y, size) => {
      ctx.beginPath();
      ctx.moveTo(x, y + size / 4);
      ctx.quadraticCurveTo(x, y, x - size / 2, y);
      ctx.quadraticCurveTo(x - size, y, x - size, y + size / 3);
      ctx.quadraticCurveTo(x - size, y + size * 0.7, x, y + size);
      ctx.quadraticCurveTo(x + size, y + size * 0.7, x + size, y + size / 3);
      ctx.quadraticCurveTo(x + size, y, x + size / 2, y);
      ctx.quadraticCurveTo(x, y, x, y + size / 4);
      ctx.closePath();
      ctx.fill();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < maxHearts; i++) {
        const h = hearts[i];
        ctx.fillStyle = `rgba(227, 11, 93, ${h.opacity})`;
        
        // Calculate sway
        h.angle += h.swaySpeed;
        const currentX = h.x + Math.sin(h.angle) * h.swayRange;
        
        drawHeart(ctx, currentX, h.y, h.size);

        // Move upwards
        h.y -= h.speed;

        // Wrap around top boundary
        if (h.y < -30) {
          h.y = height + 30;
          h.x = Math.random() * width;
        }
      }
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-luxury-black via-luxury-red to-luxury-black flex flex-col justify-center items-center py-20 px-6 overflow-hidden select-none">
      {/* Background Hearts Emitter Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />

      {/* Background soft glow */}
      <div className="absolute w-[300px] h-[300px] bg-rose-950/10 rounded-full blur-[100px] pointer-events-none z-[0]" />

      {/* Title */}
      <div className="relative text-center max-w-2xl mb-16 z-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif text-3xl sm:text-4xl md:text-5xl text-zinc-100 text-glow-red font-bold flex items-center justify-center gap-3"
        >
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-heartbeat" />
          {title}
        </motion.h2>
      </div>

      {/* Floating scattered tag cloud wrapper */}
      <div className="relative z-10 w-full max-w-4xl flex flex-wrap justify-center gap-4 sm:gap-6 px-4">
        {tags.map((tag, idx) => {
          // Semi-random drift properties for natural floating look
          const randomY = [0, -6 - (idx % 3) * 3, 6 + (idx % 2) * 2, 0];
          
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              animate={{
                y: randomY,
              }}
              style={{ originX: 0.5, originY: 0.5 }}
              // Floating speed varies
              className="inline-block"
            >
              <motion.div
                whileHover={{ 
                  scale: 1.08, 
                  boxShadow: "0 0 20px rgba(227, 11, 93, 0.4)",
                  borderColor: "rgba(227, 11, 93, 0.4)",
                  color: "#ffffff"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="glass-panel text-zinc-300 border-rose-500/10 px-5 py-3 rounded-full text-sm sm:text-base font-sans tracking-wide cursor-pointer font-medium hover:text-white shadow-md flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full shadow-[0_0_6px_#e30b5d]" />
                {tag}
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom handwritten quote */}
      <div className="relative text-center mt-20 z-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.9 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1 }}
          className="font-cursive text-3xl sm:text-4xl text-rose-300 text-glow-red"
        >
          "{bottomLine}"
        </motion.p>
      </div>
    </section>
  );
}
