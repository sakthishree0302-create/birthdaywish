import React, { useState } from 'react';
import { LETTER_DATA } from '../data/tamilContent';
import { Mail, Heart, Sparkles } from 'lucide-react';

interface LetterSectionProps {
  onOpenLetter?: () => void;
}

export const LetterSection: React.FC<LetterSectionProps> = ({ onOpenLetter }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleLetter = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState && onOpenLetter) {
      onOpenLetter();
    }
  };

  return (
    <section id="letter" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-pink-900/10 blur-[130px] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-purple-500/30 text-purple-300 text-xs font-semibold mb-3">
            <Mail className="w-3.5 h-3.5 text-purple-400" />
            <span>இதயப்பூர்வமான பிறந்தநாள் கடிதம்</span>
          </div>
          <h2 className="font-catamaran font-black text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-purple-300 via-pink-300 to-amber-300 bg-clip-text text-transparent mb-3">
            அப்பாவிற்கான வாழ்த்துக் கடிதம்
          </h2>
          <p className="font-anek text-slate-300 text-sm sm:text-base">
            கடித உறையைத் தொட்டு என் இதயப்பூர்வமான வரிகளை வாசியுங்கள்
          </p>
        </div>

        {/* Envelope Container */}
        <div className="flex justify-center">
          <div className="w-full max-w-xl">
            {/* Interactive Envelope Graphic */}
            <div
              onClick={handleToggleLetter}
              className={`relative cursor-pointer transition-all duration-500 rounded-3xl p-6 sm:p-10 border ${
                isOpen
                  ? 'bg-slate-900/90 border-pink-500/50 shadow-2xl shadow-pink-500/20'
                  : 'bg-gradient-to-b from-slate-900 via-slate-900/90 to-purple-950/60 border-slate-700/80 hover:border-pink-500/60 hover:shadow-2xl hover:shadow-pink-500/30 group'
              }`}
            >
              {/* Envelope Flap Header & Seal */}
              {!isOpen ? (
                <div className="text-center space-y-6 py-8">
                  {/* Heart Stamp / Wax Seal */}
                  <div className="relative inline-block">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-pink-600 to-rose-500 mx-auto flex items-center justify-center shadow-xl shadow-pink-500/40 group-hover:scale-110 transition-transform">
                      <Heart className="w-10 h-10 text-white fill-white animate-pulse" />
                    </div>
                    <div className="absolute -bottom-2 right-0 bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow">
                      50
                    </div>
                  </div>

                  <div>
                    <h3 className="font-catamaran font-extrabold text-2xl text-slate-100 group-hover:text-pink-300 transition-colors">
                      அன்புள்ள அப்பாவுக்கு... 💌
                    </h3>
                    <p className="font-anek text-xs text-slate-400 mt-2">
                      (கடிதத்தைத் திறக்க இங்கே தொடவும்)
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pink-500/20 border border-pink-400/40 text-pink-300 text-xs font-bold group-hover:bg-pink-500 group-hover:text-white transition-all">
                    <Sparkles className="w-4 h-4" />
                    <span>கடிதத்தைத் திறக்கவும்</span>
                  </div>
                </div>
              ) : (
                /* Opened Handwritten Letter */
                <div className="space-y-6 animate-fadeIn text-left font-arima relative">
                  {/* Letter Close / Minimize Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-pink-500/30 font-anek">
                    <span className="text-xs font-bold text-pink-400 flex items-center gap-1.5">
                      <Mail className="w-4 h-4" />
                      வாழ்த்துக் கடிதம் திறக்கப்பட்டது
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsOpen(false);
                      }}
                      className="text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded-full bg-slate-800"
                    >
                      மூடு ✕
                    </button>
                  </div>

                  {/* Letter Content with Animated Lines */}
                  <div className="glass-card rounded-2xl p-6 sm:p-8 border border-pink-500/20 bg-slate-950/70 space-y-5 text-slate-100 leading-relaxed font-arima">
                    {/* Salutation */}
                    <p className="text-2xl font-bold text-amber-300">
                      {LETTER_DATA.salutation}
                    </p>

                    {/* Paragraph 1 */}
                    <div className="space-y-2 text-base sm:text-xl text-slate-200">
                      <p className="border-l-2 border-pink-500/60 pl-3">
                        நீங்கள் எங்களுக்கு ஒரு மனிதர் மட்டுமல்ல,
                      </p>
                      <p className="border-l-2 border-pink-500/60 pl-3 font-semibold text-pink-300">
                        எங்கள் வாழ்க்கையின் வழிகாட்டி.
                      </p>
                    </div>

                    {/* Paragraph 2 */}
                    <div className="space-y-1.5 text-base sm:text-lg text-slate-200 bg-purple-950/30 p-4 rounded-xl border border-purple-500/20">
                      <p>உங்கள் உழைப்பு,</p>
                      <p>உங்கள் அன்பு,</p>
                      <p>உங்கள் தியாகம்,</p>
                      <p className="font-bold text-amber-300 pt-1">
                        எங்கள் வாழ்நாள் முழுவதும் எங்களுக்கு ஊக்கம்.
                      </p>
                    </div>

                    {/* Paragraph 3 */}
                    <div className="space-y-1.5 text-base sm:text-lg text-slate-200">
                      <p className="font-bold text-pink-300">
                        50வது பிறந்தநாளில்
                      </p>
                      <p>
                        உங்களுக்கு எல்லா மகிழ்ச்சியும், ஆரோக்கியமும், நீண்ட ஆயுளும் கிடைக்க மனமார்ந்த வாழ்த்துக்கள்.
                      </p>
                    </div>

                    {/* Closing */}
                    <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                      <p className="font-bold text-lg text-rose-300">
                        நாங்கள் எப்போதும் உங்களை நேசிக்கிறோம்.
                      </p>
                      <span className="text-3xl animate-bounce">❤️</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
