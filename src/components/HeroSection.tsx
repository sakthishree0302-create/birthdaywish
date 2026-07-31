import React from 'react';
import { HERO_DATA } from '../data/tamilContent';
import { ChevronDown, Sparkles, Heart } from 'lucide-react';

interface HeroSectionProps {
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreClick }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 overflow-hidden"
    >
      {/* Background Animated Neon Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 sm:w-[600px] h-96 sm:h-[600px] bg-gradient-to-tr from-pink-600/30 via-purple-600/20 to-amber-500/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-blue-600/20 rounded-full blur-[100px] pointer-events-none animate-float" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-rose-600/20 rounded-full blur-[100px] pointer-events-none animate-float" style={{ animationDelay: '2s' }} />

      {/* Floating Background Sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-amber-300/60 animate-float"
            style={{
              top: `${Math.random() * 90}%`,
              left: `${Math.random() * 90}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              animationDuration: `${Math.random() * 4 + 3}s`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-semibold mb-8 shadow-xl shadow-amber-500/10 hover:scale-105 transition-transform cursor-default animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
          <span>{HERO_DATA.badgeText}</span>
          <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
        </div>

        {/* Main Birthday Heading */}
        <h1 className="font-catamaran font-black text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight sm:leading-tight mb-8 tracking-tight">
          <span className="shimmer-text block drop-shadow-2xl">
            {HERO_DATA.heading}
          </span>
        </h1>

        {/* Subtitle Glass Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 mb-10 max-w-2xl mx-auto shadow-2xl backdrop-blur-xl relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500/30 via-purple-500/30 to-amber-500/30 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-500 pointer-events-none" />
          
          <div className="relative z-10 space-y-3 font-anek text-base sm:text-xl text-slate-200 leading-relaxed">
            {HERO_DATA.subtitleLines.map((line, idx) => (
              <p
                key={idx}
                className={`transition-all duration-700 ${
                  idx === 0
                    ? 'font-bold text-amber-300 text-lg sm:text-2xl text-neon-gold'
                    : idx === HERO_DATA.subtitleLines.length - 1
                    ? 'font-extrabold text-pink-300 text-lg sm:text-2xl text-neon-pink pt-2 border-t border-slate-700/60'
                    : 'text-slate-200 font-medium'
                }`}
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        {/* Glowing Animated Button */}
        <div className="flex justify-center">
          <button
            onClick={onExploreClick}
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-catamaran font-bold text-base sm:text-lg text-white bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 shadow-2xl shadow-pink-500/40 hover:shadow-pink-500/70 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span>{HERO_DATA.buttonText}</span>
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};
