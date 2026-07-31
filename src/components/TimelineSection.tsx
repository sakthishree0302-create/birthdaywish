import React, { useEffect, useRef, useState } from 'react';
import { TIMELINE_DATA } from '../data/tamilContent';
import { Sparkles, Calendar } from 'lucide-react';

export const TimelineSection: React.FC = () => {
  const [visibleItems, setVisibleItems] = useState<Record<string, boolean>>({});
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-id');
            if (id) {
              setVisibleItems((prev) => ({ ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    Object.values(itemRefs.current).forEach((el) => {
      if (el instanceof Element) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="timeline" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-purple-900/10 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-3">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>வாழ்க்கையின் பொன்னான மைல்கற்கள்</span>
          </div>
          <h2 className="font-catamaran font-black text-3xl sm:text-4xl lg:text-5xl bg-gradient-to-r from-amber-300 via-pink-300 to-purple-400 bg-clip-text text-transparent mb-4">
            வாழ்க்கைப் பாதை 50
          </h2>
          <p className="font-anek text-slate-400 text-sm sm:text-base max-w-lg mx-auto">
            அப்பாவின் 50 ஆண்டுகால பயணத்தின் வரலாற்று மைல்கற்கள்
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative">
          {/* Central Connecting Neon Line */}
          <div className="absolute left-6 md:left-1/2 top-4 bottom-4 w-1 -translate-x-1/2 bg-gradient-to-b from-pink-500 via-purple-500 to-amber-400 rounded-full opacity-60 shadow-[0_0_12px_rgba(236,72,153,0.5)]" />

          <div className="space-y-12">
            {TIMELINE_DATA.map((item, index) => {
              const isEven = index % 2 === 0;
              const isVisible = visibleItems[item.id];

              return (
                <div
                  key={item.id}
                  data-id={item.id}
                  ref={(el) => (itemRefs.current[item.id] = el)}
                  className={`relative flex flex-col md:flex-row items-center transition-all duration-700 transform ${
                    isVisible
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-12 scale-95'
                  }`}
                >
                  {/* Timeline Node Center Badge */}
                  <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-slate-950 border-2 border-pink-400 shadow-lg shadow-pink-500/40 flex items-center justify-center text-2xl animate-pulse-glow">
                      <span>{item.icon}</span>
                    </div>
                  </div>

                  {/* Content Card (Left or Right on desktop) */}
                  <div
                    className={`w-full md:w-1/2 pl-16 md:pl-0 ${
                      isEven
                        ? 'md:pr-12 md:text-right'
                        : 'md:pl-12 md:ml-auto md:text-left'
                    }`}
                  >
                    <div className="glass-card glass-card-hover rounded-2xl p-6 border border-slate-700/80 hover:border-pink-500/50 relative group">
                      <div className="flex items-center gap-2 mb-2 justify-start md:justify-start">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-md text-xs font-bold text-white bg-gradient-to-r ${item.color} shadow-sm`}
                        >
                          {item.stage}
                        </span>
                      </div>

                      <h3 className="font-catamaran font-bold text-xl text-slate-100 mb-2 flex items-center gap-2 justify-start md:justify-start">
                        <span>{item.title}</span>
                      </h3>

                      <p className="font-anek text-slate-300 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
