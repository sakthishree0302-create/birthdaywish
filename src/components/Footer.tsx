import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-4 sm:px-6 bg-slate-950 border-t border-slate-800/80 text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-4 relative z-10">
        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-pink-500 to-amber-400 p-0.5">
            <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-300" />
            </div>
          </div>
          <span className="font-catamaran font-extrabold text-lg text-slate-100">
            என் வீட்டின் ஹீரோ
          </span>
        </div>

        <p className="font-anek text-slate-300 text-sm max-w-md mx-auto">
          50 பொன்னான ஆண்டுகள் சாதனையின் நாயகனுக்கு அன்பு குடும்பத்தின் சமர்ப்பணம் ❤️
        </p>

        <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-xs text-slate-400 font-anek">
          <span>பொன்விழா பிறந்தநாள் கொண்டாட்டம்</span>
          <span className="flex items-center gap-1 text-rose-400 font-semibold">
            அன்புடன் குடும்பத்தினர் <Heart className="w-3.5 h-3.5 fill-rose-500" />
          </span>
        </div>
      </div>
    </footer>
  );
};
