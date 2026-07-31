import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music, Upload } from 'lucide-react';

type MusicMode = 'violin' | 'aariro' | 'custom';

interface ViolinNote {
  freq: number;
  duration: number; // in seconds
  pause: number;    // pause after note
}

const HAPPY_BIRTHDAY_VIOLIN_MELODY: ViolinNote[] = [
  // Happy birthday to you
  { freq: 392.00, duration: 0.35, pause: 0.08 }, // G4
  { freq: 392.00, duration: 0.22, pause: 0.08 }, // G4
  { freq: 440.00, duration: 0.55, pause: 0.08 }, // A4
  { freq: 392.00, duration: 0.55, pause: 0.08 }, // G4
  { freq: 523.25, duration: 0.55, pause: 0.08 }, // C5
  { freq: 493.88, duration: 0.95, pause: 0.25 }, // B4

  // Happy birthday to you
  { freq: 392.00, duration: 0.35, pause: 0.08 }, // G4
  { freq: 392.00, duration: 0.22, pause: 0.08 }, // G4
  { freq: 440.00, duration: 0.55, pause: 0.08 }, // A4
  { freq: 392.00, duration: 0.55, pause: 0.08 }, // G4
  { freq: 587.33, duration: 0.55, pause: 0.08 }, // D5
  { freq: 523.25, duration: 0.95, pause: 0.25 }, // C5

  // Happy birthday dear Appa
  { freq: 392.00, duration: 0.35, pause: 0.08 }, // G4
  { freq: 392.00, duration: 0.22, pause: 0.08 }, // G4
  { freq: 783.99, duration: 0.55, pause: 0.08 }, // G5
  { freq: 659.25, duration: 0.55, pause: 0.08 }, // E5
  { freq: 523.25, duration: 0.55, pause: 0.08 }, // C5
  { freq: 493.88, duration: 0.55, pause: 0.08 }, // B4
  { freq: 440.00, duration: 0.95, pause: 0.25 }, // A4

  // Happy birthday to you
  { freq: 698.46, duration: 0.35, pause: 0.08 }, // F5
  { freq: 698.46, duration: 0.22, pause: 0.08 }, // F5
  { freq: 659.25, duration: 0.55, pause: 0.08 }, // E5
  { freq: 523.25, duration: 0.55, pause: 0.08 }, // C5
  { freq: 587.33, duration: 0.55, pause: 0.08 }, // D5
  { freq: 523.25, duration: 1.20, pause: 0.70 }  // C5
];

const AARIRO_MELODY_NOTES = [
  329.63, 392.00, 440.00, 392.00, 329.63, // Aa-ri-ro Aa-ri-ro
  293.66, 261.63, 293.66, 329.63,         // Aa-raa-ri-ro
  392.00, 440.00, 523.25, 440.00, 392.00, // Aa-ri-ro Aa-ri-ro
  329.63, 293.66, 261.63                  // Aanandhame...
];

export const AudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [musicMode, setMusicMode] = useState<MusicMode>('violin');
  const [customAudioName, setCustomAudioName] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.45);
  const [showSettings, setShowSettings] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const synthTimeoutRef = useRef<number | null>(null);
  const isPlayingRef = useRef(false);
  const musicModeRef = useRef<MusicMode>('violin');
  const volumeRef = useRef(0.45);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    musicModeRef.current = musicMode;
  }, [musicMode]);

  useEffect(() => {
    volumeRef.current = volume;
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Acoustic Violin Note Synthesizer
  const playViolinNote = (ctx: AudioContext, freq: number, duration: number) => {
    if (ctx.state !== 'running') return;

    const currentVol = volumeRef.current;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';

    // Violin Vibrato LFO (~5.2 Hz)
    lfo.frequency.setValueAtTime(5.2, ctx.currentTime);
    lfoGain.gain.setValueAtTime(freq * 0.012, ctx.currentTime);
    lfo.connect(osc1.frequency);
    lfo.connect(osc2.frequency);
    lfo.start(ctx.currentTime + 0.04);

    osc1.frequency.setValueAtTime(freq, ctx.currentTime);
    osc2.frequency.setValueAtTime(freq * 1.002, ctx.currentTime);

    // Warm Wooden Body Filter
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, ctx.currentTime);
    filter.Q.setValueAtTime(2.0, ctx.currentTime);

    // Smooth Bowing Envelope
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.22 * currentVol, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.18 * currentVol, ctx.currentTime + Math.max(0.09, duration - 0.05));
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration + 0.2);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(ctx.currentTime);
    osc2.start(ctx.currentTime);

    const stopTime = ctx.currentTime + duration + 0.25;
    osc1.stop(stopTime);
    osc2.stop(stopTime);
    lfo.stop(stopTime);
  };

  // Acoustic Flute / Lullaby Note
  const playFluteNote = (ctx: AudioContext, freq: number) => {
    if (ctx.state !== 'running') return;
    const currentVol = volumeRef.current;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.18 * currentVol, ctx.currentTime + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 1.5);
  };

  const stopSynthMelody = () => {
    if (synthTimeoutRef.current) {
      clearTimeout(synthTimeoutRef.current);
      synthTimeoutRef.current = null;
    }
  };

  const startSynthLoop = (mode: MusicMode) => {
    stopSynthMelody();

    if (!audioContextRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioContextRef.current = new AudioCtx();
    }

    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    let currentStep = 0;

    const playNextStep = () => {
      if (!isPlayingRef.current || musicModeRef.current !== mode) return;

      if (mode === 'violin') {
        const note = HAPPY_BIRTHDAY_VIOLIN_MELODY[currentStep % HAPPY_BIRTHDAY_VIOLIN_MELODY.length];
        playViolinNote(ctx, note.freq, note.duration);

        currentStep++;
        const totalDelayMs = (note.duration + note.pause) * 1000;
        synthTimeoutRef.current = window.setTimeout(playNextStep, totalDelayMs);
      } else if (mode === 'aariro') {
        const freq = AARIRO_MELODY_NOTES[currentStep % AARIRO_MELODY_NOTES.length];
        playFluteNote(ctx, freq);

        currentStep++;
        synthTimeoutRef.current = window.setTimeout(playNextStep, 500);
      }
    };

    playNextStep();
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopSynthMelody();
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      if (musicMode === 'custom' && audioRef.current) {
        audioRef.current.play().catch(() => {});
      } else {
        startSynthLoop(musicMode);
      }
    }
  };

  const changeMusicMode = (newMode: MusicMode) => {
    stopSynthMelody();
    if (audioRef.current) {
      audioRef.current.pause();
    }

    setMusicMode(newMode);

    if (isPlaying) {
      if (newMode === 'custom') {
        if (audioRef.current && customAudioName) {
          audioRef.current.play().catch(() => {});
        }
      } else {
        startSynthLoop(newMode);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      stopSynthMelody();
      const url = URL.createObjectURL(file);
      if (!audioRef.current) {
        audioRef.current = new Audio(url);
      } else {
        audioRef.current.src = url;
      }
      audioRef.current.volume = volume;
      audioRef.current.loop = true;
      setCustomAudioName(file.name);

      setMusicMode('custom');
      setIsPlaying(true);

      audioRef.current.play().catch(err => console.log('Audio play error:', err));
    }
  };

  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!isPlayingRef.current) {
        setIsPlaying(true);
        if (musicModeRef.current === 'custom' && audioRef.current) {
          audioRef.current.play().catch(() => {});
        } else {
          startSynthLoop(musicModeRef.current);
        }
      }
      // Remove listeners after first interaction
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction, { once: true });
    window.addEventListener('touchstart', handleFirstInteraction, { once: true });
    window.addEventListener('keydown', handleFirstInteraction, { once: true });

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      stopSynthMelody();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const getModeLabel = () => {
    if (musicMode === 'violin') return '🎻 வயலின் ஹாப்பி பர்த்டே';
    if (musicMode === 'aariro') return '🎵 ஆரிரோ ஆரிரோ (தெய்வத்திருமகள்)';
    return customAudioName || '🎵 சொந்தப் பாடல்';
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
      <audio ref={audioRef} />

      {/* Main Glass Audio Button */}
      <div className="relative group">
        <button
          onClick={togglePlay}
          className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2.5 backdrop-blur-xl transition-all duration-300 border cursor-pointer ${
            isPlaying
              ? 'bg-gradient-to-r from-pink-500/80 to-purple-600/80 text-white border-pink-400/50 shadow-lg shadow-pink-500/30 animate-pulse-glow'
              : 'bg-white/5 text-slate-300 border-white/10 hover:border-pink-500/50 hover:text-white'
          }`}
          title={isPlaying ? 'இசை நிறுத்தப்பட்டது' : 'இசை இயங்குகிறது'}
        >
          {isPlaying ? (
            <>
              <Volume2 className="w-4 h-4 text-amber-300 animate-bounce" />
              <span className="truncate max-w-[160px] sm:max-w-[210px]">
                {getModeLabel()}
              </span>
              <div className="flex items-center gap-0.5 ml-1">
                <span className="w-1 h-3 bg-amber-300 rounded-full animate-pulse" />
                <span className="w-1 h-4 bg-pink-300 rounded-full animate-pulse delay-75" />
                <span className="w-1 h-2 bg-amber-300 rounded-full animate-pulse delay-150" />
              </div>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-slate-400" />
              <span>{getModeLabel()} (இயக்கு)</span>
            </>
          )}
        </button>
      </div>

      {/* Controls Toggle Button */}
      <button
        onClick={() => setShowSettings(!showSettings)}
        className="p-2.5 rounded-full bg-white/5 text-slate-300 border border-white/10 hover:border-purple-400 hover:text-white transition-all backdrop-blur-xl cursor-pointer"
        title="இசை அமைப்புகள்"
      >
        <Music className="w-4 h-4 text-purple-400" />
      </button>

      {/* Settings Modal Floating Dropdown */}
      {showSettings && (
        <div className="absolute top-14 right-0 w-80 glass-card rounded-2xl p-4 border border-white/15 shadow-2xl z-50 text-slate-200 text-xs sm:text-sm animate-float">
          <div className="flex justify-between items-center pb-2 mb-3 border-b border-slate-800">
            <span className="font-bold text-pink-400 flex items-center gap-1.5">
              <Music className="w-4 h-4" />
              பின்னணி இசை அமைப்புகள்
            </span>
            <button
              onClick={() => setShowSettings(false)}
              className="text-slate-400 hover:text-white text-xs px-1.5 py-0.5 rounded bg-slate-800 cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="space-y-3.5">
            {/* Song Selection Options */}
            <div className="space-y-2">
              <span className="text-slate-400 text-xs font-medium">இசை ராகத்தை தேர்வு செய்க:</span>

              {/* Violin Option */}
              <button
                onClick={() => changeMusicMode('violin')}
                className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 cursor-pointer ${
                  musicMode === 'violin'
                    ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold shadow-md shadow-amber-500/10'
                    : 'bg-slate-800/50 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className="text-base">🎻</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-xs text-amber-200 truncate">வயலின் "Happy Birthday"</p>
                  <p className="text-[10px] text-slate-400 truncate">இனிய வயலின் பின்னணி ராகம்</p>
                </div>
              </button>

              {/* Aariro Option */}
              <button
                onClick={() => changeMusicMode('aariro')}
                className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 cursor-pointer ${
                  musicMode === 'aariro'
                    ? 'bg-pink-500/20 border-pink-500/60 text-pink-300 font-bold shadow-md shadow-pink-500/10'
                    : 'bg-slate-800/50 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className="text-base">🎵</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-xs text-pink-200 truncate">ஆரிரோ ஆரிரோ</p>
                  <p className="text-[10px] text-slate-400 truncate">தெய்வத்திருமகள் (ஜி.வி. பிரகாஷ்)</p>
                </div>
              </button>

              {/* Custom Song Option */}
              <button
                onClick={() => changeMusicMode('custom')}
                className={`w-full p-2.5 rounded-xl border text-left transition-all flex items-center gap-2 cursor-pointer ${
                  musicMode === 'custom'
                    ? 'bg-purple-500/20 border-purple-500/60 text-purple-300 font-bold shadow-md shadow-purple-500/10'
                    : 'bg-slate-800/50 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span className="text-base">📁</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-xs text-purple-200 truncate">சொந்தப் பாடல் MP3</p>
                  <p className="text-[10px] text-slate-400 truncate">
                    {customAudioName || 'உங்கள் சாதனத்திலிருந்து பாடலை சேர்க்கலாம்'}
                  </p>
                </div>
              </button>
            </div>

            {/* Volume slider */}
            <div className="space-y-1 pt-1 border-t border-slate-800">
              <div className="flex justify-between text-slate-400 text-xs">
                <span>ஒலி அளவு (Volume)</span>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="w-full accent-pink-500 cursor-pointer"
              />
            </div>

            {/* Custom file upload input */}
            <div className="pt-2 border-t border-slate-800">
              <label className="block text-slate-400 mb-1.5 text-xs">
                MP3 பாடலை பதிவேற்ற:
              </label>
              <label className="flex items-center justify-center gap-2 p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 cursor-pointer text-pink-300 transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span className="truncate max-w-[190px] text-xs">
                  {customAudioName || 'பாடலைத் தேர்ந்தெடுக்கவும்...'}
                </span>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

