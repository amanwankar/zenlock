import React from 'react';
import { motion } from 'motion/react';
import { Timer, X, AlertCircle } from 'lucide-react';

interface FloatingTimerProps {
  timeRemaining: string;
  appName: string;
  appIcon: string;
  onClose: () => void;
  isStrictMode: boolean;
}

export function FloatingTimer({ timeRemaining, appName, appIcon, onClose, isStrictMode }: FloatingTimerProps) {
  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 100, opacity: 0 }}
      drag
      dragConstraints={{ left: -300, right: 0, top: 0, bottom: 400 }}
      className="fixed top-24 right-4 z-[300] cursor-grab active:cursor-grabbing"
    >
      <div className="glass-card p-3 pr-4 border-purple-500/30 bg-purple-900/20 backdrop-blur-xl flex items-center gap-3 shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-black/40 flex items-center justify-center text-xl border border-white/5 shadow-inner">
            {appIcon}
          </div>
          {isStrictMode && (
            <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-black flex items-center justify-center">
              <AlertCircle size={8} className="text-white" />
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{appName}</span>
            <div className="w-1 h-1 rounded-full bg-red-500 animate-pulse" />
          </div>
          <div className="flex items-center gap-2">
            <Timer size={14} className="text-purple-400" />
            <span className="text-lg font-mono font-bold text-white tabular-nums tracking-tight">
              {timeRemaining}
            </span>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="ml-2 w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <X size={12} className="text-white/40" />
        </button>
      </div>

      {isStrictMode && (
        <motion.p 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 text-right text-[8px] font-bold uppercase tracking-[0.2em] text-red-500/60 drop-shadow-sm"
        >
          Strict Mode Active
        </motion.p>
      )}
    </motion.div>
  );
}
