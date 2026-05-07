import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, ChevronLeft, Zap, Lock } from 'lucide-react';

interface BlockedScreenProps {
  onGoBack: () => void;
  onEmergencyUnlock: () => void;
}

export function BlockedScreen({ onGoBack, onEmergencyUnlock }: BlockedScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center p-8 overflow-hidden font-sans"
    >
      {/* Dark gradient backdrop */}
      <div className="absolute inset-0 bg-[#0A0A0A]" />
      <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="z-10 flex flex-col items-center text-center max-w-sm"
      >
        <div className="w-24 h-24 rounded-[32px] bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-10 shadow-[0_0_50px_rgba(239,68,68,0.15)] relative">
          <div className="absolute inset-0 rounded-[32px] bg-red-500/5 animate-pulse" />
          <ShieldAlert size={40} className="text-red-500 relative z-10" />
        </div>

        <h1 className="text-4xl font-display font-bold mb-6 tracking-tight text-white leading-tight">Focus Protocol <br/> <span className="text-red-500">Active</span></h1>
        
        <div className="glass-card mb-12 p-6 bg-white/[0.02] border-white/5 relative overflow-hidden">
           <div className="absolute -left-10 -top-10 w-20 h-20 bg-red-500/10 blur-3xl" />
           <p className="text-white/70 leading-relaxed italic font-medium">
             "You planned to focus for 2 hours today. Don't break your promise to yourself. The best version of you is waiting on the other side of this session."
           </p>
        </div>

        <div className="space-y-4 w-full px-4">
          <button
            onClick={onGoBack}
            className="w-full py-4 rounded-full bg-white text-black font-bold flex items-center justify-center gap-2 hover:bg-gray-100 active:scale-95 transition-all shadow-xl shadow-white/5"
          >
            <ChevronLeft size={18} />
            I'll Stay Focused
          </button>
          
          <div className="pt-8">
            <button
              onClick={onEmergencyUnlock}
              className="px-6 py-2 rounded-full border border-white/5 text-white/20 text-[10px] uppercase tracking-widest font-bold hover:text-white/40 transition-all flex items-center gap-2 mx-auto"
            >
              <Zap size={12} />
              Emergency Unlock
            </button>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-12 flex items-center gap-2 px-4 py-2 rounded-full glass-card border-white/5 text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold">
        <Lock size={12} className="text-red-500/40" />
        ZenLock Shield Active
      </div>
    </motion.div>
  );
}
