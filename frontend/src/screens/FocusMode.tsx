import React from 'react';
import { motion } from 'motion/react';
import { X, Lock } from 'lucide-react';
import { CircularTimer } from '../components/CircularTimer';
import { QUOTES } from '../constants';

interface FocusModeProps {
  onExit: () => void;
}

export function FocusMode({ onExit }: FocusModeProps) {
  const currentQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-bg overflow-hidden flex flex-col items-center justify-center p-8"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-purple-600/30 to-blue-600/30 blur-[120px]"
        />
      </div>

      <div className="absolute top-12 flex items-center gap-2 px-4 py-2 rounded-full glass-card border-white/5 text-white/50 text-xs font-semibold uppercase tracking-wider">
        <Lock size={12} className="text-purple-400" />
        Locked into Flow
      </div>

      <CircularTimer 
        initialMinutes={25} 
        isFullscreen 
        onComplete={() => alert('Good job! Take a break.')}
      />

      <div className="mt-24 max-w-sm text-center">
        <p className="text-white/60 text-lg font-display italic leading-relaxed">
          "{currentQuote}"
        </p>
      </div>

      <button
        onClick={onExit}
        className="absolute bottom-12 px-8 py-3 rounded-full glass-card hover:bg-white/5 text-white/40 hover:text-white/80 transition-all font-medium"
      >
        End Session
      </button>
    </motion.div>
  );
}
