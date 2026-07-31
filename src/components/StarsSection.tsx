import React, { useState } from 'react';
import { STAR_MESSAGES } from '../data/tamilContent';
import { StarMessage } from '../types';
import { Star, Sparkles, Trophy, Shuffle, CheckCircle } from 'lucide-react';

interface StarsSectionProps {
  onStarClick?: () => void;
}

export const StarsSection: React.FC<StarsSectionProps> = ({ onStarClick }) => {
  const [unlockedIds, setUnlockedIds] = useState<number[]>([]);
  const [selectedStar, setSelectedStar] = useState<StarMessage | null>(null);

  const handleStarSelect = (star: StarMessage) => {
    if (!unlockedIds.includes(star.id)) {
      setUnlockedIds((prev) => [...prev, star.id]);
    }
    setSelectedStar(star);
    if (onStarClick) onStarClick();
  };

  const handleRandomStar = () => {
    const randomIndex = Math.floor(Math.random() * STAR_MESSAGES.length);
    handleStarSelect(STAR_MESSAGES[randomIndex]);
  };

  const handleUnlockAll = () => {
    const allIds = STAR_MESSAGES.map((s) => s.id);
    setUnlockedIds(allIds);
    setSelectedStar(STAR_MESSAGES[49]); // 50th star
    if (onStarClick) onStarClick();
  };

  return (
    <section id="stars" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-3">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>50 ஆண்டுகள் = 50 பொன்னான நட்சத்திரங்கள்</span>
          </div>
          <h2 className="font-catamaran font-black text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent mb-4">
            50 நட்சத்திரங்களின் வாழ்த்துப் பேழை
          </h2>
          <p className="font-anek text-slate-300 text-sm sm:text-base max-w-lg mx-auto mb-6">
            ஏதேனும் ஒரு நட்சத்திரத்தைத் தொட்டு அப்பாவிற்கான அன்புச் செய்தியைக் கண்டறியுங்கள்!
          </p>

          {/* Progress Counter & Action Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-md mx-auto">
            <div className="px-4 py-2 rounded-full glass-card border border-slate-700 text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>
                திறக்கப்பட்டது: <strong className="text-amber-300 font-bold">{unlockedIds.length}</strong> / 50
              </span>
            </div>

            <button
              onClick={handleRandomStar}
              className="px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>சீரற்ற நட்சத்திரம் 🎲</span>
            </button>

            {unlockedIds.length < 50 && (
              <button
                onClick={handleUnlockAll}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>அனைத்தையும் ஒளிரச்செய் ✨</span>
              </button>
            )}
          </div>
        </div>

        {/* 50 Stars Grid */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-3 sm:gap-4 p-4 sm:p-6 glass-card rounded-3xl border border-slate-700/80 max-w-4xl mx-auto shadow-2xl">
          {STAR_MESSAGES.map((star) => {
            const isUnlocked = unlockedIds.includes(star.id);

            return (
              <button
                key={star.id}
                onClick={() => handleStarSelect(star)}
                className={`relative group p-2.5 sm:p-3.5 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 cursor-pointer border ${
                  isUnlocked
                    ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-lg shadow-amber-500/30 scale-105'
                    : 'bg-slate-900/60 border-slate-800 text-slate-500 hover:border-amber-400/60 hover:text-amber-300 hover:scale-110'
                }`}
                title={`நட்சத்திரம் ${star.id}`}
              >
                <Star
                  className={`w-6 h-6 sm:w-8 sm:h-8 transition-transform group-hover:rotate-12 ${
                    isUnlocked
                      ? 'fill-amber-400 text-amber-300 animate-pulse-glow'
                      : 'fill-transparent text-slate-600 group-hover:text-amber-400'
                  }`}
                />
                <span className="text-[10px] font-bold mt-1 font-anek">
                  {star.id}
                </span>

                {isUnlocked && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full flex items-center justify-center text-[8px] text-white font-bold shadow">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Star Appreciation Modal */}
        {selectedStar && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
            <div className="relative w-full max-w-lg glass-card rounded-3xl p-6 sm:p-8 border-2 border-amber-400/60 shadow-2xl text-center space-y-4 animate-float">
              {/* Top Star Glow Icon */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-200 mx-auto flex items-center justify-center shadow-xl shadow-amber-500/40 text-3xl">
                <span>{selectedStar.icon}</span>
              </div>

              <div className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold">
                நட்சத்திர செய்தி #{selectedStar.id} / 50
              </div>

              {/* Message */}
              <h3 className="font-catamaran font-bold text-xl sm:text-2xl text-slate-100 leading-relaxed px-2">
                "{selectedStar.message}"
              </h3>

              <p className="font-anek text-xs text-amber-300/80 pt-2">
                அப்பாவிற்கான 50 பொன்னான அன்பின் வரிகள்
              </p>

              {/* Close Button */}
              <button
                onClick={() => setSelectedStar(null)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-600 text-slate-950 font-catamaran font-extrabold text-base shadow-lg shadow-amber-500/30 hover:scale-102 active:scale-98 transition-all cursor-pointer"
              >
                சரி, அடுத்த நட்சத்திரம்! ✨
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
