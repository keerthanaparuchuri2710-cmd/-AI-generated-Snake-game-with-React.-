import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Binary, Radio, Activity } from 'lucide-react';

interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;
  genre: string;
  color: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'NEURAL_PULSE_01',
    artist: 'VOID_ARCHITECT',
    duration: '225',
    genre: 'SYNTH_NOIR',
    color: 'var(--color-glitch-cyan)',
  },
  {
    id: '2',
    title: 'CYBER_ECHO_V4',
    artist: 'NEURAL_STRATA',
    duration: '252',
    genre: 'GLITCH_LOGIC',
    color: 'var(--color-glitch-magenta)',
  },
  {
    id: '3',
    title: 'GRID_LEAK_ERROR',
    artist: 'AETHER_AI',
    duration: '178',
    genre: 'TERMINAL_CORE',
    color: '#ffffff',
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  const togglePlay = () => setIsPlaying(!isPlaying);
  
  const skipNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const skipPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setProgress(p => (p >= 100 ? 0 : p + 0.5));
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full flex flex-col gap-4 font-mono">
      {/* Header Info */}
      <div className="flex justify-between items-center text-[9px] text-zinc-600 tracking-widest uppercase">
        <span className="flex items-center gap-1"><Radio className="w-3 h-3" /> BROADCAST_O_77</span>
        <span className="flex items-center gap-1">BITRATE: 128KBPS <Binary className="w-3 h-3" /></span>
      </div>

      {/* Main Track Node */}
      <div className="relative p-4 border border-white/10 bg-black overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white/20" />
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/20" />

        <div className="relative z-10 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 border-2 flex items-center justify-center ${isPlaying ? 'animate-pulse' : ''}`} style={{ borderColor: currentTrack.color }}>
              <Activity className="w-6 h-6" style={{ color: currentTrack.color }} />
            </div>
            <div className="flex-1 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTrack.id}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                >
                  <h3 className="text-sm font-display leading-none mb-1 text-white truncate glitch-text">
                    {currentTrack.title}
                  </h3>
                  <p className="text-[10px] text-zinc-500 uppercase italic truncate tracking-tighter">
                    SOURCE: {currentTrack.artist}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Progress (Jagged) */}
          <div className="space-y-1">
            <div className="flex justify-between text-[8px] text-zinc-500 mb-1">
              <span>SYNCING...</span>
              <span>{Math.floor((Number(currentTrack.duration) * progress) / 100)}s / {currentTrack.duration}s</span>
            </div>
            <div className="h-2 w-full bg-zinc-900 overflow-hidden flex gap-1">
              {Array.from({ length: 20 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`flex-1 h-full transition-colors duration-300 ${i/20 * 100 < progress ? '' : 'bg-transparent border border-white/5'}`}
                  style={{ backgroundColor: i/20 * 100 < progress ? currentTrack.color : '' }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Glitch Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-5 group-hover:opacity-20 transition-opacity">
          <div className="absolute top-1/2 left-0 w-full h-4 bg-glitch-magenta screen-tear" />
        </div>
      </div>

      {/* Controls (Jarring) */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={skipPrev}
          className="py-3 border border-white/10 hover:bg-white hover:text-black transition-all flex justify-center"
        >
          <SkipBack className="w-4 h-4" />
        </button>
        <button
          onClick={togglePlay}
          className={`py-3 flex justify-center transition-all ${isPlaying ? 'bg-glitch-magenta text-glitch-black font-bold' : 'border border-glitch-cyan text-glitch-cyan'}`}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-1" />}
        </button>
        <button
          onClick={skipNext}
          className="py-3 border border-white/10 hover:bg-white hover:text-black transition-all flex justify-center"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      </div>

      <div className="text-[7px] text-zinc-700 text-center uppercase tracking-[0.5em] mt-2">
        ENCRYPTED_SIGNAL // NO_REPRODUCTION_ALLOWED
      </div>
    </div>
  );
};
