import React, { useState, useEffect } from 'react';
import { INITIAL_WISHES_RAIN } from '../data/tamilContent';
import { WishRainItem } from '../types';
import { CloudRain, Send, Sparkles, RefreshCw } from 'lucide-react';

export const WishesRainSection: React.FC = () => {
  const [wishes, setWishes] = useState<string[]>(INITIAL_WISHES_RAIN);
  const [customWish, setCustomWish] = useState('');
  const [rainItems, setRainItems] = useState<WishRainItem[]>([]);

  // Colors for falling text
  const colors = [
    '#f43f5e', // pink
    '#fbbf24', // amber
    '#a855f7', // purple
    '#38bdf8', // sky
    '#34d399', // emerald
    '#f472b6', // rose
  ];

  // Generate falling rain particles
  useEffect(() => {
    const generateRain = () => {
      const items: WishRainItem[] = [];
      const count = 28;

      for (let i = 0; i < count; i++) {
        const randomWish = wishes[Math.floor(Math.random() * wishes.length)];
        items.push({
          id: `${i}-${Date.now()}-${Math.random()}`,
          text: randomWish,
          left: Math.random() * 92 + 4, // 4% to 96%
          duration: Math.random() * 8 + 6, // 6s to 14s
          delay: Math.random() * 8, // 0s to 8s
          fontSize: `${Math.floor(Math.random() * 8) + 14}px`, // 14px to 22px
          opacity: Math.random() * 0.5 + 0.5,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
      setRainItems(items);
    };

    generateRain();
  }, [wishes]);

  const handleAddCustomWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (customWish.trim()) {
      setWishes((prev) => [customWish.trim(), ...prev]);
      setCustomWish('');
    }
  };

  return (
    <section id="wishes-rain" className="py-24 px-4 sm:px-6 relative overflow-hidden min-h-[600px] flex flex-col justify-between">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-cyan-900/10 blur-[130px] pointer-events-none" />

      {/* Falling Rain Container Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {rainItems.map((item) => (
          <div
            key={item.id}
            className="absolute font-catamaran font-bold whitespace-nowrap drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] pointer-events-none select-none"
            style={{
              left: `${item.left}%`,
              top: `-50px`,
              fontSize: item.fontSize,
              color: item.color,
              opacity: item.opacity,
              animationName: 'rainFall',
              animationDuration: `${item.duration}s`,
              animationDelay: `${item.delay}s`,
              animationIterationCount: 'infinite',
              animationTimingFunction: 'linear',
            }}
          >
            {item.text}
          </div>
        ))}
      </div>

      {/* Main Foreground Interface */}
      <div className="max-w-3xl mx-auto relative z-10 text-center space-y-8 w-full">
        {/* Header */}
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-3">
            <CloudRain className="w-3.5 h-3.5 text-cyan-400" />
            <span>வாழ்த்து மழை பெய்கிறது</span>
          </div>
          <h2 className="font-catamaran font-black text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-cyan-300 via-pink-300 to-amber-300 bg-clip-text text-transparent mb-3">
            அன்பான வாழ்த்து மழை
          </h2>
          <p className="font-anek text-slate-300 text-sm sm:text-base max-w-lg mx-auto">
            வானத்திலிருந்து பொழியும் பிறந்தநாள் வாழ்த்துக்கள். உங்கள் சொந்த வாழ்த்தையும் மழையில் சேர்க்கலாம்!
          </p>
        </div>

        {/* Custom Wish Input Form in Pure Tamil */}
        <div className="glass-card rounded-3xl p-6 border border-slate-700/80 max-w-xl mx-auto shadow-2xl backdrop-blur-xl">
          <form onSubmit={handleAddCustomWish} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={customWish}
              onChange={(e) => setCustomWish(e.target.value)}
              placeholder="உங்கள் வாழ்த்தை இங்கே எழுதுங்கள்... 🌸"
              className="flex-1 bg-slate-950/80 border border-slate-700 rounded-2xl px-4 py-3 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:border-cyan-400 font-anek"
              required
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-catamaran font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 hover:scale-102 active:scale-98 transition-all cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>வாழ்த்து அனுப்பு</span>
            </button>
          </form>
        </div>

        {/* Recent Wishes Tags Preview */}
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto pt-2">
          {wishes.slice(0, 10).map((wish, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-full glass-card border border-slate-700 text-xs font-semibold text-slate-300 animate-fadeIn"
            >
              {wish}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
