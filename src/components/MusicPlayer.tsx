import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music2, Volume2, AudioLines } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'AI Synth Explorer',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    coverUrl: 'https://picsum.photos/seed/neon1/400/400'
  },
  {
    id: '2',
    title: 'Cyber Runner',
    artist: 'Digital Dreamer',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    coverUrl: 'https://picsum.photos/seed/cyber2/400/400'
  },
  {
    id: '3',
    title: 'Synth Orbit',
    artist: 'Neural Wave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    coverUrl: 'https://picsum.photos/seed/synth3/400/400'
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const track = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    skipForward();
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const seek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setProgress(val);
    if (audioRef.current) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-black/60 backdrop-blur-xl border border-magenta-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(236,72,153,0.15)]" id="music-player">
      <audio 
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      <div className="flex items-center gap-6 mb-6">
        <div className="relative w-24 h-24 flex-shrink-0">
          <motion.div 
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
            className="w-full h-full rounded-full overflow-hidden border-2 border-magenta-500/50 p-1 bg-black shadow-[0_0_15px_rgba(236,72,153,0.3)]"
          >
            <img 
              src={track.coverUrl} 
              alt={track.title} 
              className="w-full h-full object-cover rounded-full opacity-80"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          {isPlaying && (
             <div className="absolute -bottom-2 -right-2 bg-magenta-500 p-1.5 rounded-full shadow-[0_0_10px_rgba(236,72,153,0.8)]">
                <AudioLines size={12} className="text-white animate-pulse" />
             </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-white truncate drop-shadow-[0_0_8px_rgba(236,72,153,0.5)] uppercase tracking-tight">
            {track.title}
          </h3>
          <p className="text-sm text-magenta-400 font-mono truncate">{track.artist}</p>
          <div className="mt-2 flex items-center gap-1">
             <span className="text-[10px] px-1.5 py-0.5 bg-magenta-500/20 text-magenta-300 rounded border border-magenta-500/30 font-mono">AI GENERATED</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden cursor-pointer group">
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={progress} 
            onChange={seek}
            className="absolute inset-0 w-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="absolute top-0 left-0 h-full bg-magenta-500 shadow-[0_0_10px_rgba(236,72,153,0.8)] transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={skipBack}
              className="text-magenta-400 hover:text-white transition-colors"
            >
              <SkipBack size={24} />
            </button>
            <button 
              onClick={togglePlay}
              className="w-12 h-12 flex items-center justify-center bg-magenta-600 hover:bg-magenta-500 text-white rounded-full transition-all hover:scale-110 active:scale-95 shadow-[0_0_15px_rgba(236,72,153,0.5)]"
            >
              {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
            </button>
            <button 
              onClick={skipForward}
              className="text-magenta-400 hover:text-white transition-colors"
            >
              <SkipForward size={24} />
            </button>
          </div>

          <div className="flex items-center gap-2 group">
            <Volume2 size={16} className="text-magenta-400 group-hover:text-magenta-300 transition-colors" />
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 accent-magenta-500 opacity-60 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
