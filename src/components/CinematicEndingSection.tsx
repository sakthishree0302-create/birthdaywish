import React, { useState, useEffect, useRef } from 'react';
import { CINEMATIC_ENDING_DATA } from '../data/tamilContent';
import { Sparkles, Play, RotateCcw, Heart, Trophy, Flame } from 'lucide-react';

interface CinematicEndingSectionProps {
  onTriggerFireworks: () => void;
}

export const CinematicEndingSection: React.FC<CinematicEndingSectionProps> = ({
  onTriggerFireworks,
}) => {
  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Background Thousands of Glowing Particles Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = 600);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth;
        height = canvas.height = 600;
      }
    };
    window.addEventListener('resize', handleResize);

    // Particle pool
    const particlesCount = 200;
    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      color: string;
      vx: number;
      vy: number;
      alpha: number;
    }> = [];

    const colors = ['#f43f5e', '#fbbf24', '#a855f7', '#38bdf8', '#e11d48', '#ffffff'];

    for (let i = 0; i < particlesCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 0.6,
        vy: -Math.random() * 0.8 - 0.2,
        alpha: Math.random() * 0.7 + 0.3,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Dark space gradient background
      const bgGlow = ctx.createRadialGradient(
        width / 2,
        height / 2,
        50,
        width / 2,
        height / 2,
        width / 1.5
      );
      bgGlow.addColorStop(0, '#0f172a');
      bgGlow.addColorStop(1, '#020617');
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < 0) {
          p.y = height;
          p.x = Math.random() * width;
        }
        if (p.x < 0 || p.x > width) p.x = Math.random() * width;

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Cinematic Sequence Timings
  const startCinematicSequence = () => {
    setIsPlaying(true);
    setStep(1);

    // Step 2 pause
    setTimeout(() => {
      setStep(2);
    }, 2800);

    // Step 3 final pause + fireworks
    setTimeout(() => {
      setStep(3);
      onTriggerFireworks();
    }, 5600);
  };

  useEffect(() => {
    // Auto-start sequence when user scrolls to ending section
    const el = document.getElementById('ending');
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isPlaying && step === 0) {
          startCinematicSequence();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isPlaying, step]);

  return (
    <section id="ending" className="relative py-28 px-4 sm:px-6 bg-slate-950 overflow-hidden min-h-[650px] flex items-center justify-center">
      {/* Background Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none w-full h-full" />

      {/* Foreground Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-rose-500/40 text-rose-300 text-xs sm:text-sm font-semibold shadow-xl">
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>என் காவிய நாயகனின் 50வது பொன்விழா</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
        </div>

        {/* Cinematic Animated Text Container */}
        <div className="min-h-[220px] flex flex-col items-center justify-center space-y-6">
          {step >= 1 && (
            <p className="font-catamaran font-extrabold text-2xl sm:text-4xl text-slate-300 tracking-wide animate-fadeIn transition-all duration-700">
              "{CINEMATIC_ENDING_DATA.line1}"
            </p>
          )}

          {step >= 2 && (
            <h2 className="font-catamaran font-black text-4xl sm:text-6xl md:text-7xl bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent text-neon-pink animate-fadeIn transition-all duration-700 py-2">
              {CINEMATIC_ENDING_DATA.line2}
            </h2>
          )}

          {step >= 3 && (
            <div className="space-y-4 animate-fadeIn transition-all duration-700 pt-4">
              <h1 className="font-catamaran font-black text-3xl sm:text-5xl md:text-6xl text-amber-300 text-neon-gold shimmer-text">
                {CINEMATIC_ENDING_DATA.line3}
              </h1>

              <div className="max-w-xl mx-auto glass-card p-4 rounded-2xl border border-pink-500/30 bg-gradient-to-r from-pink-500/10 to-purple-500/10 shadow-xl my-3">
                <p className="font-catamaran font-bold text-lg sm:text-xl text-pink-300">
                  {CINEMATIC_ENDING_DATA.daughterLine}
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 text-rose-400 text-sm font-bold pt-1">
                <Heart className="w-5 h-5 fill-rose-500 animate-bounce" />
                <span>நான் எப்போதும் உங்களை நேசிக்கிறேன் அப்பா!</span>
                <Heart className="w-5 h-5 fill-rose-500 animate-bounce" />
              </div>
            </div>
          )}
        </div>

        {/* Action Replay & Celebration Trigger Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            onClick={() => {
              setStep(0);
              setTimeout(() => startCinematicSequence(), 100);
            }}
            className="px-6 py-3.5 rounded-full bg-slate-900 border border-slate-700 text-slate-200 hover:border-pink-500/50 hover:text-white font-catamaran font-bold text-sm flex items-center gap-2 transition-all cursor-pointer shadow-xl active:scale-95"
          >
            <RotateCcw className="w-4 h-4 text-pink-400" />
            <span>மீண்டும் கொண்டாடுவோம் 🔄</span>
          </button>

          <button
            onClick={onTriggerFireworks}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-amber-500 text-white font-catamaran font-extrabold text-sm sm:text-base flex items-center gap-2 shadow-2xl shadow-pink-500/40 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <Flame className="w-5 h-5 text-amber-300 animate-bounce" />
            <span>பட்டாசு வெடிக்கவும்! 🎆</span>
          </button>
        </div>
      </div>
    </section>
  );
};
