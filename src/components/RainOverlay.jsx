import React, { useEffect, useRef } from 'react';

export default function RainOverlay() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    let width = canvas.width = canvas.getBoundingClientRect().width;
    let height = canvas.height = canvas.getBoundingClientRect().height;

    // Handle resize
    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
    };
    window.addEventListener('resize', handleResize);

    // Create rain drops (falling rain)
    const maxDrops = 75;
    const drops = [];
    for (let i = 0; i < maxDrops; i++) {
      drops.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        length: Math.random() * 15 + 10,
        speed: Math.random() * 6 + 4,
        opacity: Math.random() * 0.12 + 0.03
      });
    }

    // Create sliding drops on glass
    const glassDrops = [];
    const maxGlassDrops = 25;
    for (let i = 0; i < maxGlassDrops; i++) {
      glassDrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.8,
        speed: Math.random() * 0.8 + 0.3,
        opacity: Math.random() * 0.2 + 0.05
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw falling rain (subtle rose tint to blend with dark luxury aesthetic)
      for (let i = 0; i < maxDrops; i++) {
        const d = drops[i];
        ctx.beginPath();
        ctx.strokeStyle = `rgba(227, 11, 93, ${d.opacity})`;
        ctx.lineWidth = 1;
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + (d.speed * 0.08), d.y + d.length);
        ctx.stroke();

        d.y += d.speed;
        d.x += d.speed * 0.08;

        if (d.y > height) {
          d.y = -d.length;
          d.x = Math.random() * width;
          d.speed = Math.random() * 6 + 4;
        }
      }

      // Draw sliding drops on glass (white translucent circles leaving subtle trails)
      for (let i = 0; i < maxGlassDrops; i++) {
        const gd = glassDrops[i];
        
        ctx.beginPath();
        ctx.fillStyle = `rgba(255, 255, 255, ${gd.opacity})`;
        ctx.arc(gd.x, gd.y, gd.r, 0, Math.PI * 2);
        ctx.fill();

        // Slide down
        gd.y += gd.speed;

        // Draw a light fading trailing line behind the sliding drop
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 255, 255, ${gd.opacity * 0.15})`;
        ctx.lineWidth = gd.r * 0.6;
        ctx.moveTo(gd.x, gd.y - 12);
        ctx.lineTo(gd.x, gd.y);
        ctx.stroke();

        if (gd.y > height) {
          gd.y = -10;
          gd.x = Math.random() * width;
          gd.speed = Math.random() * 0.8 + 0.3;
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
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}
