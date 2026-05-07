import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Check, Smartphone, Layers, Fingerprint } from 'lucide-react';

interface PermissionStep {
  id: string;
  title: string;
  description: string;
  icon: any;
}

const STEPS: PermissionStep[] = [
  { id: 'accessibility', title: 'Accessibility Service', description: 'Allows real-time detection of app launches to enforce your focus protocol.', icon: Fingerprint },
  { id: 'usage', title: 'Usage Stats Access', description: 'Required to track screen time and enforce daily app limits.', icon: Smartphone },
  { id: 'overlay', title: 'Draw Over Apps', description: 'Enables the Focus Shield overlay to block distracting content instantly.', icon: Layers }
];

export function PermissionProtocol({ onComplete }: { onComplete: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(s => s + 1);
    } else {
      onComplete();
    }
  };

  const step = STEPS[currentStep];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] bg-bg flex flex-col items-center justify-center p-8 overflow-hidden"
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[20%] left-[20%] w-64 h-64 bg-purple-600 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] right-[20%] w-64 h-64 bg-blue-600 rounded-full blur-[100px]" />
      </div>

      <div className="z-10 max-w-sm w-full text-center">
        <div className="mb-12 relative flex items-center justify-center">
          <div className="absolute inset-0 bg-white/5 rounded-full blur-2xl" />
          <motion.div 
            key={step.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-24 h-24 rounded-[32px] glass-card flex items-center justify-center border-purple-500/20 text-purple-400 relative z-10"
          >
            <step.icon size={40} />
          </motion.div>
        </div>

        <motion.div
           key={step.id + '-text'}
           initial={{ y: 10, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
        >
          <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold mb-4">Step {currentStep + 1} of 3</p>
          <h2 className="text-3xl font-display font-bold mb-4">{step.title}</h2>
          <p className="text-white/50 leading-relaxed mb-12 text-sm">
            {step.description}
          </p>
        </motion.div>

        <button
          onClick={handleNext}
          className="w-full py-4 bg-white text-black font-bold rounded-full flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-white/10"
        >
          Authorize Access
          <Check size={18} />
        </button>

        <div className="mt-12 flex justify-center gap-2">
          {STEPS.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1 rounded-full transition-all duration-500 ${
                idx === currentStep ? 'w-8 bg-purple-500' : idx < currentStep ? 'w-4 bg-green-500' : 'w-4 bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
