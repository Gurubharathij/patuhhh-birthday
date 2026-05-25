import React, { useEffect, useRef } from 'react';

// Highly optimized heart drawer (removed slow shadowBlur filters)
const drawHeartColored = (ctx, x, y, size, opacity, fillStyle) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.moveTo(0, -size / 4);
  ctx.bezierCurveTo(-size / 2, -size * 3/4, -size, -size / 3, -size, size / 4);
  ctx.bezierCurveTo(-size, size * 3/4, -size / 4, size * 1.1, 0, size * 1.5);
  ctx.bezierCurveTo(size / 4, size * 1.1, size, size * 3/4, size, size / 4);
  ctx.bezierCurveTo(size, -size / 3, size / 2, -size * 3/4, 0, -size / 4);
  ctx.closePath();
  ctx.fillStyle = fillStyle;
  ctx.globalAlpha = opacity;
  ctx.fill();
  ctx.restore();
};

export default function FireworksCanvas() {
  const canvasRef = useRef(null);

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

    const fireworks = [];
    const particles = [];
    const stars = [];
    const hearts = [];
    const ripples = [];
    const cursorSparks = [];

    // Ambient stars initialize
    const starCount = 80;
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        size: Math.random() * 1.4 + 0.4,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.025 + 0.005
      });
    }

    // Ambient floating pink/red hearts initialize
    const heartCount = 18;
    for (let i = 0; i < heartCount; i++) {
      hearts.push({
        x: Math.random() * width,
        y: Math.random() * height + 50,
        size: Math.random() * 6 + 3.0,
        vy: -Math.random() * 0.32 - 0.12,
        vx: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.18 + 0.04,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: Math.random() * 0.008 + 0.002
      });
    }

    // Curated soft romantic firework colors
    const colors = [
      '#f472b6', // soft rose pink
      '#ec4899', // hot pink
      '#a855f7', // purple violet
      '#fbbf24', // golden yellow
      '#f59e0b', // warm amber
      '#ffe4e6', // champagne white
      '#818cf8'  // lavender blue
    ];
    const getRomanticColor = () => colors[Math.floor(Math.random() * colors.length)];

    // Curated magical blue heart burst colors
    const bluePalette = [
      '#38bdf8', // neon cyan
      '#06b6d4', // cyan
      '#60a5fa', // sky blue
      '#818cf8', // indigo
      '#c084fc', // purple-blue
      '#ffffff'  // white highlight
    ];
    const getBlueColor = () => bluePalette[Math.floor(Math.random() * bluePalette.length)];

    class Firework {
      constructor(sx, sy, tx, ty) {
        this.x = sx;
        this.y = sy;
        this.sx = sx;
        this.sy = sy;
        this.tx = tx;
        this.ty = ty;
        this.distanceToTarget = Math.hypot(tx - sx, ty - sy);
        this.distanceTraveled = 0;
        this.coordinates = [];
        this.coordinateCount = 3;
        while (this.coordinateCount--) {
          this.coordinates.push([this.x, this.y]);
        }
        this.angle = Math.atan2(ty - sy, tx - sx);
        this.speed = 2.0;
        this.acceleration = 1.035;
        this.color = getRomanticColor();
      }

      update(index) {
        this.coordinates.pop();
        this.coordinates.unshift([this.x, this.y]);

        this.speed *= this.acceleration;
        const vx = Math.cos(this.angle) * this.speed;
        const vy = Math.sin(this.angle) * this.speed;

        this.x += vx;
        this.y += vy;
        this.distanceTraveled = Math.hypot(this.x - this.sx, this.y - this.sy);

        // Rocket path sparks (throttled for performance)
        if (Math.random() > 0.45) {
          particles.push({
            x: this.x,
            y: this.y,
            vx: (Math.random() - 0.5) * 1.2,
            vy: (Math.random() - 0.5) * 1.2 + 0.8,
            size: Math.random() * 1.5 + 0.5,
            color: this.color,
            opacity: 0.65,
            decay: 0.04,
            friction: 0.95
          });
        }

        if (this.distanceTraveled >= this.distanceToTarget) {
          explode(this.tx, this.ty, this.color);
          fireworks.splice(index, 1);
        }
      }

      draw() {
        ctx.beginPath();
        ctx.moveTo(this.coordinates[this.coordinates.length - 1][0], this.coordinates[this.coordinates.length - 1][1]);
        ctx.lineTo(this.x, this.y);
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    const explode = (tx, ty, color) => {
      const sparkCount = Math.floor(Math.random() * 20) + 45; // slightly reduced count for high FPS
      const isCrackle = Math.random() > 0.55;

      for (let i = 0; i < sparkCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 1.2;
        particles.push({
          x: tx,
          y: ty,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2.4 + 0.8,
          color,
          opacity: 1.0,
          decay: Math.random() * 0.018 + 0.008,
          friction: 0.94,
          gravity: 0.1,
          isCrackle: isCrackle && Math.random() > 0.8,
          hasCracked: false
        });
      }
    };

    const triggerBlueHeartBlast = (cx, cy) => {
      const heartCount = Math.floor(Math.random() * 6) + 15; // 15 to 20 hearts
      const hasLargeHeart = Math.random() > 0.3;
      const largeHeartIdx = hasLargeHeart ? Math.floor(Math.random() * heartCount) : -1;

      for (let i = 0; i < heartCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3.8 + 1.2;
        const clr = getBlueColor();
        const isLarge = i === largeHeartIdx;
        const size = isLarge ? (Math.random() * 5 + 14) : (Math.random() * 5 + 3.5);

        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          size,
          color: clr,
          opacity: 1.0,
          decay: Math.random() * 0.015 + 0.008,
          friction: 0.95,
          gravity: -0.03,
          type: 'blue-heart',
          rotate: Math.random() * Math.PI * 2,
          rotateSpeed: (Math.random() - 0.5) * 0.03
        });
      }

      // Blue dust sparks
      const dustCount = Math.floor(Math.random() * 10) + 20;
      for (let k = 0; k < dustCount; k++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1.5;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: Math.random() * 2.0 + 0.5,
          color: getBlueColor(),
          opacity: 1.0,
          decay: Math.random() * 0.03 + 0.015,
          friction: 0.93,
          gravity: 0.02,
          type: 'blue-dust'
        });
      }
    };

    const addRipple = (x, y) => {
      ripples.push({
        x,
        y,
        r: 10,
        maxR: 90,
        opacity: 0.8,
        decay: 0.02
      });
    };

    const addCursorTrail = (x, y) => {
      const isHeart = Math.random() > 0.86;
      cursorSparks.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 1.0,
        vy: (Math.random() - 0.5) * 1.0 - 0.3,
        size: isHeart ? (Math.random() * 3.0 + 4.0) : (Math.random() * 2.2 + 0.6),
        color: getBlueColor(),
        opacity: 0.8,
        decay: isHeart ? 0.018 : 0.028,
        friction: 0.96,
        gravity: isHeart ? -0.02 : 0.01,
        type: isHeart ? 'blue-heart' : 'blue-dust',
        rotate: Math.random() * Math.PI * 2,
        rotateSpeed: (Math.random() - 0.5) * 0.03
      });
    };

    let autoLaunchTimer = 0;

    const draw = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      // 1. Draw Twinkling Stars
      stars.forEach((s) => {
        s.twinklePhase += s.twinkleSpeed;
        const opacity = Math.max(0.1, 0.45 + Math.sin(s.twinklePhase) * 0.35);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        ctx.fill();
      });

      // 2. Ambient Pink Hearts
      const bpm = 70;
      const msPerBeat = (60 / bpm) * 1000;
      const beatProgress = (Date.now() % msPerBeat) / msPerBeat;
      const LFO = Math.sin(beatProgress * Math.PI);
      const speedMultiplier = 1.0 + LFO * 0.35;

      hearts.forEach((h) => {
        h.y += h.vy * speedMultiplier;
        h.x += h.vx;
        h.driftPhase += h.driftSpeed;
        h.x += Math.sin(h.driftPhase) * 0.12;

        const currentOpacity = Math.max(0.02, h.opacity + Math.sin(h.driftPhase) * 0.02);
        drawHeartColored(ctx, h.x, h.y, h.size, currentOpacity, `rgba(244, 114, 182, ${currentOpacity})`);

        if (h.y < -30) {
          h.y = height + 30;
          h.x = Math.random() * width;
        }
      });

      // 3. Click Ripples
      for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
        const r = ripples[rIdx];
        r.r += (r.maxR - r.r) * 0.07;
        r.opacity -= r.decay;

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${r.opacity})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        if (r.opacity <= 0) {
          ripples.splice(rIdx, 1);
        }
      }

      // 4. Cursor Trails (Sparks & Hearts)
      for (let cIdx = cursorSparks.length - 1; cIdx >= 0; cIdx--) {
        const s = cursorSparks[cIdx];
        if (s.friction) s.vx *= s.friction;
        if (s.gravity) s.vy += s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.opacity -= s.decay;

        if (s.type === 'blue-heart') {
          s.rotate += s.rotateSpeed;
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rotate);
          drawHeartColored(ctx, 0, 0, s.size, Math.max(0, s.opacity), s.color);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = Math.max(0, s.opacity);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        if (s.opacity <= 0) {
          cursorSparks.splice(cIdx, 1);
        }
      }

      // 5. Firework Rockets
      for (let i = fireworks.length - 1; i >= 0; i--) {
        fireworks[i].draw();
        fireworks[i].update(i);
      }

      // 6. Particle Systems
      // Performance Cap: Limit maximum particles to avoid thread lag
      if (particles.length > 350) {
        particles.splice(0, particles.length - 350);
      }

      for (let j = particles.length - 1; j >= 0; j--) {
        const p = particles[j];
        if (p.friction) p.vx *= p.friction;
        if (p.gravity) p.vy += p.gravity;

        p.x += p.vx;
        p.y += p.vy;

        if (p.life !== undefined) {
          p.life--;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = Math.max(0, p.opacity * (p.life / p.maxLife));
          ctx.fill();
          ctx.globalAlpha = 1;

          if (p.life <= 0) {
            particles.splice(j, 1);
          }
        } else {
          p.opacity -= p.decay;

          if (p.type === 'blue-heart') {
            p.rotate += p.rotateSpeed;
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotate);
            drawHeartColored(ctx, 0, 0, p.size, Math.max(0, p.opacity), p.color);
            ctx.restore();
          } else {
            if (p.isCrackle && !p.hasCracked && p.opacity < 0.45) {
              p.hasCracked = true;
              for (let c = 0; c < 5; c++) {
                const cAngle = Math.random() * Math.PI * 2;
                const cSpeed = Math.random() * 1.8 + 0.6;
                particles.push({
                  x: p.x,
                  y: p.y,
                  vx: Math.cos(cAngle) * cSpeed,
                  vy: Math.sin(cAngle) * cSpeed,
                  size: Math.random() * 1.0 + 0.3,
                  color: '#fbbf24',
                  opacity: 0.9,
                  life: Math.random() * 15 + 8,
                  maxLife: 25,
                  friction: 0.94,
                  gravity: 0.05
                });
              }
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = Math.max(0, p.opacity);
            ctx.fill();
            ctx.globalAlpha = 1;
          }

          if (p.opacity <= p.decay) {
            particles.splice(j, 1);
          }
        }
      }

      // Periodically fire auto rockets
      if (autoLaunchTimer >= 60) {
        const sx = Math.random() * width;
        const sy = height;
        const tx = Math.random() * width;
        const ty = Math.random() * (height / 2.5) + 65;
        fireworks.push(new Firework(sx, sy, tx, ty));
        
        if (Math.random() > 0.65) {
          setTimeout(() => {
            const sx2 = Math.random() * width;
            const tx2 = Math.random() * width;
            const ty2 = Math.random() * (height / 2.5) + 65;
            fireworks.push(new Firework(sx2, sy, tx2, ty2));
          }, 350);
        }
        autoLaunchTimer = 0;
      } else {
        autoLaunchTimer++;
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    // Mouse handlers with distance-throttled move events to prevent lagging/pointer stuttering
    let lastX = 0;
    let lastY = 0;

    const handleClick = (e) => {
      const sx = e.clientX;
      const sy = height;
      const tx = e.clientX;
      const ty = e.clientY;
      fireworks.push(new Firework(sx, sy, tx, ty));
      triggerBlueHeartBlast(e.clientX, e.clientY);
      addRipple(e.clientX, e.clientY);
    };

    const handleMouseMove = (e) => {
      const distance = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (distance > 10) { // Only spawn trail if pointer moved at least 10px
        addCursorTrail(e.clientX, e.clientY);
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    canvas.addEventListener('click', handleClick);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (canvas) {
        canvas.removeEventListener('click', handleClick);
      }
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full cursor-crosshair z-[2]"
    />
  );
}
