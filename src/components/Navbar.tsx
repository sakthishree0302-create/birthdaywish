import React, { useState, useEffect } from 'react';
import { Heart, Star, Mail, Sparkles, Trophy, Calendar } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0510]/80 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo / Title in Tamil */}
        <button
          onClick={() => scrollToSection('hero')}
          className="flex items-center gap-2 group text-left cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-pink-500 via-purple-600 to-amber-400 p-0.5 shadow-md shadow-pink-500/20 group-hover:rotate-6 transition-transform">
            <div className="w-full h-full bg-[#0a0510] rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            </div>
          </div>
          <div>
            <h1 className="font-catamaran font-black text-sm sm:text-base bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
              என் வீட்டின் ஹீரோ
            </h1>
            <p className="text-[10px] text-slate-300/80 font-medium">அப்பாவின் 50வது பிறந்தநாள்</p>
          </div>
        </button>

        {/* Navigation items in pure Tamil */}
        <nav className="hidden md:flex items-center gap-1.5 bg-white/5 p-1.5 rounded-full border border-white/10 backdrop-blur-xl">
          <button
            onClick={() => scrollToSection('timeline')}
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>வாழ்க்கை பாதை</span>
          </button>
          <button
            onClick={() => scrollToSection('reasons')}
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1"
          >
            <Heart className="w-3.5 h-3.5 text-rose-400" />
            <span>காரணங்கள்</span>
          </button>
          <button
            onClick={() => scrollToSection('stars')}
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1"
          >
            <Star className="w-3.5 h-3.5 text-yellow-400" />
            <span>50 நட்சத்திரங்கள்</span>
          </button>
          <button
            onClick={() => scrollToSection('letter')}
            className="px-3 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1"
          >
            <Mail className="w-3.5 h-3.5 text-purple-400" />
            <span>கடிதம்</span>
          </button>
          <button
            onClick={() => scrollToSection('ending')}
            className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/20 hover:scale-105 transition-all flex items-center gap-1"
          >
            <Trophy className="w-3.5 h-3.5 text-amber-200" />
            <span>கொண்டாட்டம்</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
