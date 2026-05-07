import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, X, Lock } from 'lucide-react';
import { formatTime } from '../lib/utils';

interface CircularTimerProps {
  initialMinutes: number;
  onComplete?: () => void;
  onExit?: () => void;
  isFullscreen?: boolean;
}

export function CircularTimer({ initialMinutes, onComplete, onExit, isFullscreen }: CircularTimerProps) {
  const [seconds, setSeconds] = useState(initialMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const totalSeconds = initialMinutes * 60;

  useEffect(() => {
    let interval: number | undefined;
    if (isActive && seconds > 0) {
      interval = window.setInterval(() => {
        setSeconds((s) => s - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      onComplete?.();
    }
    return () => clearInterval(interval);
  }, [isActive, seconds, onComplete]);

  const progress = (seconds / totalSeconds) * 100;
  const radius = 150;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={`flex flex-col items-center justify-center ${isFullscreen ? 'scale-110' : ''}`}>
      <div className="relative w-80 h-80 flex items-center justify-center">
        {/* Progress Ring Background */}
        <svg className="absolute w-full h-full -rotate-90">
          <circle
            cx="160"
            cy="160"
            r={radius}
            fill="transparent"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="8"
          />
          {/* Pulse Glow Effect */}
          <AnimatePresence>
            {isActive && (
              <motion.circle
                cx="160"
                cy="160"
                r={radius}
                fill="transparent"
                stroke="url(#timerGradient)"
                strokeWidth="20"
                strokeLinecap="round"
                initial={{ opacity: 0, scale: 1 }}
                animate={{ 
                  opacity: [0, 0.2, 0],
                  scale: [1, 1.05, 1],
                  strokeDashoffset 
                }}
                transition={{ 
                  opacity: { repeat: Infinity, duration: 2 },
                  scale: { repeat: Infinity, duration: 2 },
                  strokeDashoffset: { ease: "linear", duration: 0.5 }
                }}
                style={{ strokeDasharray: circumference }}
                className="blur-xl"
              />
            )}
          </AnimatePresence>

          {/* Active Progress Ring */}
          <motion.circle
            cx="160"
            cy="160"
            r={radius}
            fill="transparent"
            stroke="url(#timerGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ ease: "linear", duration: 0.5 }}
            style={{ strokeDasharray: circumference }}
            className="drop-shadow-[0_0_15px_rgba(139,92,246,0.6)]"
          />
          <defs>
            <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Glow Background Elements */}
        {isActive && (
          <motion.div 
            animate={{ 
              opacity: [0.1, 0.2, 0.1],
              scale: [1, 1.2, 1]
            }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute w-64 h-64 bg-purple-600/10 rounded-full blur-[100px] -z-10"
          ></motion.div>
        )}

        <div className="z-10 text-center">
          <span className="text-xs text-purple-400 uppercase tracking-widest font-bold mb-2 block">
            {isActive ? 'Session Active' : 'Ready to Focus'}
          </span>
          <div className="flex items-center justify-center gap-1 text-7xl font-mono font-bold tracking-tighter">
            {seconds >= 3600 && (
              <>
                <motion.div
                  key={`hours-${Math.floor(seconds / 3600)}`}
                  initial={{ y: 20, opacity: 0, filter: 'blur(10px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  className="tabular-nums text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                >
                  {Math.floor(seconds / 3600).toString().padStart(2, '0')}
                </motion.div>
                <motion.span 
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="text-white/20"
                >
                  :
                </motion.span>
              </>
            )}
            <motion.div
              key={`mins-${Math.floor((seconds % 3600) / 60)}`}
              initial={{ y: 20, opacity: 0, filter: 'blur(10px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              className="tabular-nums text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              {Math.floor((seconds % 3600) / 60).toString().padStart(2, '0')}
            </motion.div>
            <motion.span 
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="text-white/20"
            >
              :
            </motion.span>
            <motion.div
              key={`secs-${seconds % 60}`}
              initial={{ y: 20, opacity: 0, filter: 'blur(10px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              className="tabular-nums text-purple-200 drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]"
            >
              {(seconds % 60).toString().padStart(2, '0')}
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-12 flex items-center gap-6">
        <button
          onClick={() => setIsActive(!isActive)}
          className="px-8 py-3 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-all shadow-xl shadow-white/10"
        >
          {isActive ? 'Pause Flow' : 'Stay Focused'}
        </button>
        <button
          onClick={() => {
            setIsActive(false);
            setSeconds(totalSeconds);
          }}
          className="px-8 py-3 rounded-full bg-white/10 border border-white/20 text-white font-bold backdrop-blur-sm transition-all"
        >
          Reset Session
        </button>
      </div>
    </div>
  );
}
