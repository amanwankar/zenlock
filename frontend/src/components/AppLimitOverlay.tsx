import React from 'react';
import { motion } from 'motion/react';
import { Timer, ArrowLeft, Zap, Smartphone, ChevronRight } from 'lucide-react';
import { AppConfig } from '../types';

interface AppLimitOverlayProps {
  app: AppConfig;
  onGoBack: () => void;
  onExtend: () => void;
  isStrictMode?: boolean;
}

export function AppLimitOverlay({ app, onGoBack, onExtend, isStrictMode }: AppLimitOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[250] bg-black flex flex-col items-center justify-center p-8 text-center overflow-hidden"
    >
      {/* Decorative Wallpaper/Ambient Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black" />
      </div>
      
      <motion.div
        initial={{ y: 40, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 20 }}
        className="max-w-xs w-full relative z-10"
      >
        <div className="mb-12 relative flex justify-center">
          <div className="absolute inset-0 rounded-full bg-white/5 blur-2xl transform scale-150" />
          <motion.div 
            animate={{ 
              y: [0, -4, 0],
              rotate: [0, 1, 0, -1, 0]
            }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="w-28 h-28 rounded-[40px] glass-card flex items-center justify-center text-5xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] relative z-10 border-white/10 bg-white/[0.03]"
          >
            {app.icon}
          </motion.div>
          <div className="absolute -bottom-4 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-widest z-20 backdrop-blur-md">
            Protocol Denied
          </div>
        </div>

        <h2 className="text-4xl font-display font-bold mb-6 tracking-tight leading-[1.1] text-balance">
          {isStrictMode ? "Flow Locked." : "Focus Session."} <br/> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
            {isStrictMode ? "Strict Enforcement." : "Stay on Track."}
          </span>
        </h2>
        
        <p className="text-white/40 text-sm mb-12 leading-relaxed max-w-[260px] mx-auto font-medium">
          {isStrictMode 
            ? `ZenLock Strict Mode is preventing access to ${app.name}. No manual overrides allowed in this state.`
            : `Your scheduled limit for ${app.name} has been reached. Please return to your focus task.`}
        </p>

        <div className="space-y-4">
          <button
            onClick={onGoBack}
            className="w-full py-5 rounded-2xl bg-white text-black font-extrabold flex items-center justify-center gap-3 active:scale-95 transition-all shadow-[0_20px_40px_-12px_rgba(255,255,255,0.2)]"
          >
            <ArrowLeft size={20} strokeWidth={3} />
            Eject App
          </button>
          
          {!isStrictMode && (
            <button
              onClick={onExtend}
              className="w-full py-5 rounded-2xl glass-card border-white/5 text-white/50 font-bold flex items-center justify-center gap-3 hover:bg-white/5 hover:text-white transition-all active:scale-95"
            >
              <Timer size={18} className="text-purple-400" />
              Bypass (10m)
            </button>
          )}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/5 shadow-inner">
               <Smartphone size={12} className="text-white/20" />
               <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold">System Enforcement V.2.4</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
