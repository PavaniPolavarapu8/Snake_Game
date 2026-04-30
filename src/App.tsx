import React from 'react';
import { motion } from 'motion/react';
import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { Box, Gamepad2, Disc3, Radio } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-slate-200 font-sans selection:bg-cyan-500/30 overflow-x-hidden pt-12 pb-24 px-4 sm:px-6 relative">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,#1e1b4b_0%,transparent_50%)]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,#4c1d95_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <header className="max-w-7xl mx-auto mb-12 relative">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-3">
             <div className="bg-cyan-500/20 p-2 rounded-lg border border-cyan-500/30">
                <Gamepad2 size={24} className="text-cyan-400" />
             </div>
             <div>
                <h1 className="text-2xl font-black italic tracking-tighter uppercase text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
                  Synth<span className="text-cyan-400">Snake</span>
                </h1>
                <p className="text-[10px] uppercase tracking-[0.3em] font-mono text-cyan-500/60">Neural Arcade Experience</p>
             </div>
          </div>

          <div className="flex items-center gap-6 text-[10px] font-mono uppercase tracking-widest text-slate-500">
             <div className="flex items-center gap-2">
                <Radio size={14} className="text-red-500 animate-pulse" />
                <span>Live Feed</span>
             </div>
             <div className="flex items-center gap-2">
                <Box size={14} />
                <span>v1.0.4 rdy</span>
             </div>
          </div>
        </motion.div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
        {/* Left Column - Music Player */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-4 flex flex-col gap-6"
        >
          <div className="flex items-center gap-2 px-2">
             <Disc3 size={18} className="text-magenta-400 animate-spin-slow" />
             <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-magenta-400/80">Audio Core</h2>
          </div>
          <MusicPlayer />
          
          <div className="hidden lg:block bg-white/5 border border-white/10 rounded-2xl p-6 mt-4">
             <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-4">Neural Analytics</h3>
             <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between text-[8px] font-mono uppercase text-slate-500">
                       <span>Layer 0{i} Integrity</span>
                       <span>{90 + i}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${90 + i}%` }}
                        transition={{ delay: 1 + i * 0.2 }}
                        className="h-full bg-cyan-500/40" 
                       />
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </motion.div>

        {/* Center/Right Column - Snake Game */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-8 bg-white/5 border border-white/10 rounded-3xl p-4 sm:p-8 backdrop-blur-sm shadow-2xl relative overflow-hidden"
        >
          {/* Subtle grid pattern for the main container */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
          
          <div className="relative z-10">
            <SnakeGame />
          </div>
        </motion.div>
      </main>

      <footer className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-[10px] font-mono tracking-widest uppercase">
          <p>© 2026 SYNTH_SNAKE_CORP // ALL RIGHTS RESERVED</p>
          <div className="flex gap-4">
             <a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a>
             <a href="#" className="hover:text-cyan-400 transition-colors">Changelog</a>
             <a href="#" className="hover:text-cyan-400 transition-colors">API v1</a>
          </div>
      </footer>
    </div>
  );
}

