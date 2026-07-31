import React from 'react';
import { REASONS_DATA } from '../data/tamilContent';
import { Heart, Sparkles } from 'lucide-react';

export const ReasonsSection: React.FC = () => {
  return (
    <section id="reasons" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-rose-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-rose-500/30 text-rose-300 text-xs font-semibold mb-3">
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
            <span>என் இதயத்தின் ஆழத்திலிருந்து</span>
          </div>
          <h2 className="font-catamaran font-black text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-rose-300 via-pink-400 to-amber-300 bg-clip-text text-transparent mb-4">
            நான் உங்களை நேசிப்பதற்கான காரணங்கள்
          </h2>
          <p className="font-anek text-slate-400 text-sm sm:text-base max-w-lg mx-auto">
            ஒவ்வொரு நொடியும் என்னை வழிநடத்தும் உன்னதமான குணங்கள்
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {REASONS_DATA.map((reason, idx) => (
            <div
              key={reason.id}
              className={`glass-card glass-card-hover rounded-3xl p-6 sm:p-8 border border-slate-700/80 relative overflow-hidden group flex flex-col justify-between ${
                idx === REASONS_DATA.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Background gradient overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${reason.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
              />

              <div>
                {/* Icon Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center text-3xl shadow-inner group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <span>{reason.icon}</span>
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-slate-300 group-hover:border-pink-500/50 group-hover:text-pink-300 transition-colors">
                    {reason.tag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-catamaran font-bold text-xl sm:text-2xl text-slate-100 mb-3 group-hover:text-pink-300 transition-colors flex items-center gap-2">
                  <span>{reason.title}</span>
                </h3>

                {/* Description */}
                <p className="font-anek text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  {reason.description}
                </p>
              </div>

              {/* Bottom Decorative Sparkle */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 group-hover:text-pink-400 transition-colors">
                <span className="font-medium">அன்புடன் என்றும்...</span>
                <Sparkles className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
