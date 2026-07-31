import React, { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';

export interface ConfettiFireworksRef {
  triggerFireworks: () => void;
  triggerConfetti: () => void;
}

export const ConfettiFireworksCanvas = forwardRef<ConfettiFireworksRef, {}>((_, ref) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const particlesRef = useRef<
    Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
      alpha: number;
      decay: number;
      gravity: number;
      rotation?: number;
      rotSpeed?: number;
      shape?: 'circle' | 'square' | 'star';
    }>
  >([]);

  useImperativeHandle(ref, () => ({
    triggerFireworks: () => spawnFireworks(),
    triggerConfetti: () => spawnConfetti(),
  }));

  const colors = [
    '#f43f5e',
    '#ec4899',
    '#d946ef',
    '#a855f7',
    '#8b5cf6',
    '#6366f1',
    '#3b82f6',
    '#0ea5e9',
    '#06b6d4',
    '#10b981',
    '#eab308',
    '#f97316',
  ];

  const spawnConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.width;
    const height = canvas.height;

    // Spawn 100 confetti pieces from left and right corners
    for (let i = 0; i < 120; i++) {
      const fromLeft = Math.random() > 0.5;
      particlesRef.current.push({
        x: fromLeft ? 0 : width,
        y: height * 0.7,
        vx: fromLeft ? Math.random() * 12 + 6 : -(Math.random() * 12 + 6),
        vy: -(Math.random() * 15 + 10),
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 4,
        alpha: 1,
        decay: Math.random() * 0.008 + 0.005,
        gravity: 0.25,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
        shape: Math.random() > 0.4 ? 'square' : 'circle',
      });
    }
  };

  const spawnFireworks = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.width;
    const height = canvas.height;

    // Multiple fireworks bursts across the screen
    const burstCount = 6;
    for (let b = 0; b < burstCount; b++) {
      setTimeout(() => {
        const cx = Math.random() * (width * 0.7) + width * 0.15;
        const cy = Math.random() * (height * 0.4) + height * 0.15;
        const color = colors[Math.floor(Math.random() * colors.length)];

        for (let i = 0; i < 60; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 8 + 2;
          particlesRef.current.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: color,
            size: Math.random() * 4 + 2,
            alpha: 1,
            decay: Math.random() * 0.015 + 0.01,
            gravity: 0.08,
            shape: 'circle',
          });
        }
      }, b * 300);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;

        if (p.rotation !== undefined && p.rotSpeed) {
          p.rotation += p.rotSpeed;
        }

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;

        if (p.shape === 'square') {
          ctx.translate(p.x, p.y);
          if (p.rotation) ctx.rotate(p.rotation);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50 pointer-events-none w-full h-full"
    />
  );
});

ConfettiFireworksCanvas.displayName = 'ConfettiFireworksCanvas';
