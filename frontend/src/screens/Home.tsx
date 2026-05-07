import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, Power, Play, Zap, ArrowLeft } from 'lucide-react';
import { QUOTES } from '../constants';
import { AppConfig } from '../types';

interface HomeProps {
  onStartFocus: () => void;
  onSimulateDistraction: (name: string) => void;
  isActivated: boolean;
  onToggleActivation: () => void;
  onBack: () => void;
  onNavigate: (screen: any) => void;
  apps: AppConfig[];
  activeMode?: any;
}

export function Home({ onStartFocus, onSimulateDistraction, isActivated, onToggleActivation, onBack, onNavigate, apps, activeMode }: HomeProps) {
  const controlledApps = apps.filter(a => a.isBlocked);
  const totalUsedTime = apps.reduce((acc, curr) => acc + curr.usedTime, 0);
  
  const stats = [
    { label: 'Work Time', value: `${Math.floor(totalUsedTime / 1.5)}m`, color: 'text-primary' },
    { label: 'Time Used', value: `${totalUsedTime}m`, color: 'text-red-400' },
    { label: 'Streak', value: '0 Days', color: 'text-orange-400' },
  ];

  const [currentQuoteIdx, setCurrentQuoteIdx] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    }, 10000); // Rotate every 10 seconds
    return () => clearInterval(interval);
  }, []);

  const currentQuote = QUOTES[currentQuoteIdx];

  return (
    <div className="max-w-md mx-auto h-full flex flex-col pt-8 pb-32">
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Activation Button */}
        <div className="mb-12 relative flex items-center justify-center">
          <motion.div
            animate={{
              scale: isActivated ? [1, 1.15, 1] : 1,
              opacity: isActivated ? [0.3, 0.6, 0.3] : 0.1,
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className={`absolute inset-0 rounded-full blur-[40px] ${isActivated ? 'bg-primary' : 'bg-gray-500'}`}
          />
          <button 
            onClick={onToggleActivation}
            className={`relative w-48 h-48 rounded-full glass-card flex flex-col items-center justify-center gap-2 border-2 transition-all duration-700 active:scale-95 ${
              isActivated 
                ? 'border-primary shadow-lg shadow-primary/30' 
                : 'border-white/10 grayscale'
            }`}
          >
            <Power size={48} className={isActivated ? 'text-primary' : 'text-white/20'} />
            <span className={`text-[10px] uppercase tracking-[0.3em] font-bold ${isActivated ? 'text-primary' : 'text-white/20'}`}>
              {isActivated ? 'ACTIVE' : 'START'}
            </span>
          </button>
        </div>

        <div className="w-full glass-card p-8 flex flex-col items-center bg-white/[0.02]">
          <div className="w-full flex justify-between items-center mb-6">
            <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold tracking-widest uppercase">
              Current activity
            </div>
            <Zap size={14} className={isActivated ? 'text-accent animate-pulse' : 'text-white/10'} />
          </div>
          
          <p className="text-primary text-[10px] uppercase tracking-[0.3em] font-bold mb-2">My Current Task</p>
          <p className="text-2xl font-display font-semibold text-white mb-8 text-center leading-tight">
            {activeMode ? activeMode.title : 'Ready to Start'}
          </p>
          
          <button 
            onClick={onStartFocus}
            disabled={!isActivated}
            className={`w-full py-4 rounded-full font-bold transition-all shadow-xl active:scale-95 flex items-center justify-center gap-2 ${
              isActivated 
                ? 'bg-white text-black shadow-white/10' 
                : 'bg-white/5 text-white/20 border border-white/5 cursor-not-allowed'
            }`}
          >
            <Play size={18} fill="currentColor" />
            Start Working
          </button>
        </div>

        {/* App Control Shortcut */}
        <div 
          onClick={() => onNavigate('app-control')}
          className="w-full mt-4 glass-card p-4 flex items-center justify-between bg-secondary/5 group cursor-pointer hover:bg-secondary/10 transition-all active:scale-[0.99]"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
               <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
            </div>
            <div>
              <h4 className="text-sm font-bold">App Control Center</h4>
              <p className="text-[9px] text-white/40 uppercase font-bold tracking-widest">{controlledApps.length} Apps Active • {totalUsedTime}m Used</p>
            </div>
          </div>
          <motion.div whileHover={{ x: 5 }}>
            <svg className="w-5 h-5 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.p 
            key={currentQuoteIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-12 text-center text-gray-400 italic px-8 leading-relaxed max-w-xs font-medium text-sm"
          >
            "{currentQuote}"
          </motion.p>
        </AnimatePresence>

        {/* Simulation Triggers */}
        <div className="flex flex-col gap-3 mt-8 items-center">
          <button 
            onClick={() => onSimulateDistraction('Instagram')}
            className="flex items-center gap-2 text-white/10 hover:text-white/40 transition-colors text-[9px] uppercase tracking-widest font-bold"
          >
            <AlertCircle size={12} />
            Test App Block
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-12">
        {stats.map((s) => (
          <div key={s.label} className="glass-card p-4 flex flex-col items-center bg-white/[0.02]">
            <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1 font-sans">
              {s.label}
            </span>
            <span className={`text-xs font-bold ${s.color}`}>{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
