import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export function LockScreen() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-[150] bg-bg flex flex-col items-center justify-between py-24 px-8 overflow-hidden">
      {/* Aesthetic abstract background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-[60%] bg-gradient-to-b from-purple-900/40 to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-blue-900/30 rounded-full blur-[120px]" />
      </div>

      <div className="z-10 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white/40 text-sm uppercase tracking-[0.3em] font-bold mb-2"
        >
          {time.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-8xl font-display font-light tracking-tighter"
        >
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </motion.h1>
      </div>

      <div className="z-10 flex flex-col items-center w-full max-w-xs">
        <div className="w-full glass-card p-6 border-white/5 bg-white/[0.02]">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 border border-purple-500/20 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            </div>
            <div>
              <p className="text-xs text-white/30 uppercase tracking-widest font-bold">Now Working On</p>
              <h3 className="text-white font-medium">Creative Writing</h3>
            </div>
          </div>
          <div className="mt-8 flex items-end justify-between">
            <p className="text-3xl font-display font-medium">18:42</p>
            <p className="text-xs text-white/30 mb-1">Until 11:30 AM</p>
          </div>
        </div>

        <p className="mt-12 text-white/20 text-xs tracking-widest uppercase font-bold text-center italic leading-relaxed">
          "The secret of getting ahead is getting started."
        </p>
      </div>

      <div className="z-10 w-12 h-1 bg-white/20 rounded-full mb-4" />
    </div>
  );
}
