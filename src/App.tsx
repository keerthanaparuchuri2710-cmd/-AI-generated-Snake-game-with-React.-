import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, ShieldAlert, Cpu, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 lg:p-8 overflow-hidden font-sans">
      <div className="noise-overlay" />
      
      {/* Glitch Background Strips */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-[10%] left-0 w-full h-[1px] bg-glitch-cyan shadow-[0_0_10px_#00ffff]" />
        <div className="absolute top-[40%] left-0 w-full h-[2px] bg-glitch-magenta shadow-[0_0_10px_#ff00ff]" />
        <div className="absolute top-[70%] left-0 w-full h-[1px] bg-white shadow-[0_0_10px_#ffffff]" />
      </div>

      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-4 relative z-10">
        
        {/* Main Terminal Cluster */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col gap-4"
        >
          <header className="glitch-border bg-glitch-black p-4 flex justify-between items-center overflow-hidden">
            <div className="flex items-center gap-3">
              <Terminal className="w-5 h-5 text-glitch-cyan" />
              <h1 className="text-xl font-display glitch-text tracking-widest leading-none">
                PROTOCOL:NEON_PULSE
              </h1>
            </div>
            <div className="flex items-center gap-6 text-[10px] font-mono text-glitch-magenta">
              <span className="flex items-center gap-1 animate-pulse italic">
                <ShieldAlert className="w-3 h-3" /> SECURITY_BREACH: DETECTED
              </span>
              <span className="text-white">ID: 0x7F22A</span>
            </div>
          </header>

          <main className="glitch-border bg-glitch-black p-2 relative">
            <div className="absolute top-0 right-0 p-2 text-[8px] text-zinc-600 font-mono">
              RENDER_ENGINE_V4.02 // ASIA_EAST_NODE
            </div>
            <div className="flex justify-center items-center py-8">
              <SnakeGame />
            </div>
          </main>

          <footer className="grid grid-cols-3 gap-4">
            <div className="glitch-border bg-glitch-black/80 p-3 flex flex-col gap-1">
              <div className="text-[10px] text-zinc-500 font-mono flex items-center gap-1">
                <Cpu className="w-3 h-3" /> CORE_SYNC
              </div>
              <div className="h-1 bg-zinc-900 overflow-hidden">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: ["0%", "80%", "40%", "90%"] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="h-full bg-glitch-cyan" 
                />
              </div>
            </div>
            <div className="glitch-border bg-glitch-black/80 p-3 flex flex-col gap-1">
              <div className="text-[10px] text-zinc-500 font-mono flex items-center gap-1">
                <Activity className="w-3 h-3" /> ATMOS_FEED
              </div>
              <div className="text-lg font-display text-white italic">OPERATIONAL</div>
            </div>
            <div className="glitch-border bg-glitch-black/80 p-3 flex flex-col gap-1 justify-center items-center border-glitch-magenta">
              <div className="text-[10px] text-glitch-magenta font-mono animate-bounce tracking-widest">W_U_T_C_H_I_N_G</div>
            </div>
          </footer>
        </motion.div>

        {/* Sidebar Data Node */}
        <aside className="flex flex-col gap-4">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 sticky top-4 space-y-4"
          >
            <div className="glitch-border bg-glitch-black p-4 border-glitch-magenta">
              <h2 className="text-xs font-display text-glitch-magenta mb-4">SONIC_INTERROGATION</h2>
              <MusicPlayer />
            </div>

            <div className="p-4 bg-glitch-magenta text-glitch-black font-display text-[10px] tracking-tighter leading-tight screen-tear">
              CRITICAL: BUFFER_UNDERFLOW PREVENTED. DO NOT DISCONNECT THE NEURAL LINK. SOUND IS THE ONLY TRUTH LEFT IN THE GRID.
            </div>

            <div className="glitch-border bg-glitch-black p-4 space-y-4 border-white/20">
              <div className="text-[10px] font-mono text-zinc-500 mb-2">// NODE_LOGS</div>
              <div className="space-y-2 font-mono text-[9px] text-zinc-400">
                <p className="flex justify-between">
                  <span>[14:32:01] INITIALIZED</span>
                  <span className="text-glitch-cyan">OK</span>
                </p>
                <p className="flex justify-between">
                  <span>[14:32:05] DATA_SCRAPE</span>
                  <span className="text-glitch-cyan">100%</span>
                </p>
                <p className="flex justify-between">
                  <span>[14:32:08] IDENTITY_NULL</span>
                  <span className="text-glitch-magenta">WARN</span>
                </p>
                <p className="flex justify-between">
                  <span>[14:32:12] GRID_COLLAPSE</span>
                  <span className="text-zinc-700 italic">PENDING...</span>
                </p>
              </div>
            </div>
          </motion.div>
        </aside>

      </div>

      {/* Extreme Accents */}
      <div className="fixed top-2 left-2 text-[8px] font-mono text-glitch-cyan opacity-50 select-none">SYSTEM_USER: ANONYMOUS</div>
      <div className="fixed bottom-2 right-2 text-[8px] font-mono text-glitch-magenta opacity-50 select-none">V_0.9.1_EXPERIMENTAL</div>
    </div>
  );
}
