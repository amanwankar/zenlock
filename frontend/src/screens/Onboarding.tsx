import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, Check, ArrowLeft, Clock, Target, 
  Smartphone, Zap, Shield, Sparkles, Plus, X,
  Timer, Lock, ArrowRight, BookOpen, Briefcase, 
  Dumbbell, Brain, Scale, Palette
} from 'lucide-react';
import { LIFESTYLE_TEMPLATES, MOCK_APPS } from '../constants';
import { LifestyleTemplate, AppConfig } from '../types';

interface OnboardingProps {
  onSelect: (template: LifestyleTemplate, config?: any) => void;
  onBack?: () => void;
}

type OnboardingStep = 
  | 'WELCOME' 
  | 'TEMPLATE' 
  | 'QUESTIONS' 
  | 'SCHEDULE' 
  | 'PERMISSIONS' 
  | 'BLOCKING' 
  | 'FINAL';

export function Onboarding({ onSelect, onBack }: OnboardingProps) {
  const [step, setStep] = useState<OnboardingStep>('WELCOME');
  const [selectedTemplates, setSelectedTemplates] = useState<LifestyleTemplate[]>([]);
  const [config, setConfig] = useState({
    wakeUpTime: '07:00',
    goals: ['Work'] as string[],
    distractingApps: ['insta', 'tiktok'],
    focusHours: 4,
    appLimits: {} as Record<string, number>
  });
  const [questionIdx, setQuestionIdx] = useState(0);

  const QUESTIONS = [
    {
      id: 'wakeUp',
      title: 'What time do you usually wake up?',
      type: 'time',
      field: 'wakeUpTime'
    },
    {
      id: 'goal',
      title: 'What are your main goals?',
      type: 'options',
      options: ['Study', 'Work', 'Fitness', 'Reduce Screen Time'],
      field: 'goals'
    },
    {
      id: 'distractions',
      title: 'Which apps distract you the most?',
      type: 'apps',
      field: 'distractingApps'
    },
    {
      id: 'focusHours',
      title: 'How many hours do you want to focus daily?',
      type: 'slider',
      min: 1,
      max: 12,
      field: 'focusHours'
    }
  ];

  const handleNext = () => {
    switch (step) {
      case 'WELCOME': setStep('TEMPLATE'); break;
      case 'TEMPLATE': setStep('QUESTIONS'); break;
      case 'QUESTIONS':
        if (questionIdx < QUESTIONS.length - 1) {
          setQuestionIdx(q => q + 1);
        } else {
          setStep('SCHEDULE');
        }
        break;
      case 'SCHEDULE': setStep('PERMISSIONS'); break;
      case 'PERMISSIONS': setStep('BLOCKING'); break;
      case 'BLOCKING': setStep('FINAL'); break;
      case 'FINAL': 
        if (selectedTemplates.length > 0) onSelect(selectedTemplates[0], config);
        break;
    }
  };

  const handlePrev = () => {
    switch (step) {
      case 'WELCOME': onBack?.(); break;
      case 'TEMPLATE': setStep('WELCOME'); break;
      case 'QUESTIONS':
        setStep('TEMPLATE');
        break;
      case 'SCHEDULE': setStep('QUESTIONS'); break;
      case 'PERMISSIONS': setStep('SCHEDULE'); break;
      case 'BLOCKING': setStep('PERMISSIONS'); break;
      case 'FINAL': setStep('BLOCKING'); break;
    }
  };

  const renderWelcome = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="text-center flex flex-col items-center justify-center h-full min-h-[60vh]"
    >
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
        <motion.div 
          animate={{ 
            rotate: [0, 5, -5, 0],
            scale: [1, 1.05, 1] 
          }}
          transition={{ duration: 6, repeat: Infinity }}
          className="w-32 h-32 rounded-[2.5rem] bg-[#0D0D0D] border border-white/5 flex items-center justify-center shadow-2xl relative z-10 overflow-hidden"
        >
          <img src="/logo.png" alt="ZenLock Logo" className="w-full h-full object-cover" />
        </motion.div>
      </div>
      <h1 className="text-6xl font-display font-bold text-gradient mb-2 leading-tight">ZenLock</h1>
      <p className="text-primary text-[10px] uppercase tracking-[0.4em] font-bold mb-8">Control your own time and mind</p>
      <p className="text-white/40 text-lg max-w-sm mb-12 leading-relaxed">
        A neural companion for deep work and digital sovereignty.
      </p>
      <button 
        onClick={handleNext}
        className="group relative px-12 py-5 bg-white text-black font-bold rounded-full overflow-hidden hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/10"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity" />
        <span className="relative flex items-center gap-3 text-lg">
          Get Started
          <ChevronRight size={20} />
        </span>
      </button>
    </motion.div>
  );

  const renderTemplateSelector = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1"
    >
      <div className="mb-12 text-center">
        <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold mb-4">Step 1 of 6</p>
        <h2 className="text-4xl font-display font-bold text-gradient mb-4">Pick a Schedule</h2>
        <p className="text-white/40 max-w-xs mx-auto text-sm">Select a starting point for your new daily routine.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {LIFESTYLE_TEMPLATES.map((t, idx) => {
          const isSelected = selectedTemplates.some(temp => temp.id === t.id);
          return (
            <motion.button
              key={t.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => {
                const next = isSelected 
                  ? selectedTemplates.filter(temp => temp.id !== t.id)
                  : [...selectedTemplates, t];
                setSelectedTemplates(next);
              }}
              className={`glass-card p-5 flex items-center gap-5 text-left border-white/5 hover:border-white/20 transition-all ${
                isSelected ? 'ring-2 ring-purple-500 bg-white/10 shadow-[0_0_20px_rgba(168,85,247,0.2)]' : ''
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-inner ${
                isSelected ? 'bg-purple-500/20' : 'bg-white/5'
              }`}>
                {t.icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-white leading-tight mb-1">{t.name}</h3>
                <p className="text-[11px] text-white/30 leading-snug">{t.description}</p>
              </div>
              {isSelected ? <Check size={18} className="text-purple-400" /> : <ChevronRight size={18} className="text-white/10" />}
            </motion.button>
          );
        })}
      </div>

      <button 
        onClick={handleNext}
        disabled={selectedTemplates.length === 0}
        className={`mt-8 w-full py-4 rounded-full font-bold transition-all ${
          selectedTemplates.length > 0 
            ? 'bg-white text-black shadow-xl shadow-white/5' 
            : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5'
        }`}
      >
        Next Step
      </button>
    </motion.div>
  );

  const renderQuestions = () => {
    const q = QUESTIONS[questionIdx];
    return (
      <motion.div 
        key={q.id}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 flex flex-col items-center justify-center py-12"
      >
        <div className="mb-8 text-center w-full">
          <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold mb-6">A Few Questions</p>
          <div className="w-full h-1 bg-white/5 rounded-full mb-12 overflow-hidden">
            <motion.div 
              className="h-full bg-purple-500"
              initial={{ width: 0 }}
              animate={{ width: `${((questionIdx + 1) / QUESTIONS.length) * 100}%` }}
            />
          </div>
          <h2 className="text-4xl font-display font-bold leading-tight px-4">{q.title}</h2>
        </div>

        <div className="w-full max-w-sm px-4">
          {q.type === 'time' && (
            <input 
              type="time" 
              value={config.wakeUpTime}
              onChange={(e) => setConfig({...config, wakeUpTime: e.target.value})}
              className="w-full bg-white/5 border-2 border-white/10 rounded-3xl px-8 py-6 text-4xl font-bold text-center text-white focus:border-purple-500 outline-none transition-all"
            />
          )}

          {q.type === 'options' && (
            <div className="grid grid-cols-1 gap-4">
              {q.options?.map((opt) => {
                const isSelected = config.goals.includes(opt);
                return (
                  <button
                    key={opt}
                    onClick={() => {
                      const next = isSelected 
                        ? config.goals.filter(g => g !== opt)
                        : [...config.goals, opt];
                      setConfig({...config, goals: next});
                    }}
                    className={`py-5 rounded-2xl border-2 font-bold transition-all flex items-center justify-center gap-3 ${
                      isSelected 
                        ? 'bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-500/20' 
                        : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                    }`}
                  >
                    {opt}
                    {isSelected && <Check size={18} />}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'apps' && (
            <div className="grid grid-cols-2 gap-4">
              {MOCK_APPS.slice(0, 6).map((app) => {
                const isSelected = config.distractingApps.includes(app.id);
                return (
                  <button
                    key={app.id}
                    onClick={() => {
                      const next = isSelected 
                        ? config.distractingApps.filter(id => id !== app.id)
                        : [...config.distractingApps, app.id];
                      setConfig({...config, distractingApps: next});
                    }}
                    className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-3 transition-all ${
                      isSelected 
                        ? 'bg-purple-500 border-purple-500 shadow-lg shadow-purple-500/20' 
                        : 'bg-white/5 border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <span className="text-2xl">{app.icon}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{app.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'slider' && (
            <div className="flex flex-col items-center gap-8">
              <span className="text-7xl font-display font-bold text-gradient">{config.focusHours}h</span>
              <input 
                type="range"
                min={q.min}
                max={q.max}
                value={config.focusHours}
                onChange={(e) => setConfig({...config, focusHours: parseInt(e.target.value)})}
                className="w-full accent-purple-500"
              />
            </div>
          )}
        </div>

        <button 
          onClick={handleNext}
          className="mt-16 w-full max-w-xs py-5 bg-white text-black font-bold rounded-full shadow-xl flex items-center justify-center gap-3"
        >
          {questionIdx === QUESTIONS.length - 1 ? 'Finish' : 'Next'}
          <ArrowRight size={20} />
        </button>
      </motion.div>
    );
  };

  const renderSchedulePreview = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex-1"
    >
       <div className="mb-12 text-center">
        <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold mb-4">Schedule Ready</p>
        <h2 className="text-4xl font-display font-bold text-gradient">Your Focus Schedule</h2>
      </div>

      <div className="glass-card overflow-hidden border-white/5 mb-8">
        <div className="p-6 space-y-6">
          {[
            { time: '07:00', task: 'Wake Up & Routine', type: 'fitness', color: 'bg-green-500' },
            { time: '08:30', task: 'Work Session', type: 'productive', color: 'bg-blue-500' },
            { time: '12:00', task: 'Lunch Break', type: 'neutral', color: 'bg-purple-500' },
            { time: '13:00', task: 'Study Session', type: 'productive', color: 'bg-blue-500' },
          ].map((item, idx) => (
            <div key={idx} className="flex gap-6 items-start relative">
              <div className="flex flex-col items-center gap-1 shrink-0 w-12">
                <span className="text-[10px] font-bold text-white/30">{item.time}</span>
                <div className={`w-1 flex-1 rounded-full ${item.color} opacity-20`} />
              </div>
              <div className="glass-card flex-1 p-4 border-l-4 border-l-white/10 bg-white/[0.02]">
                <h4 className="text-sm font-bold text-white/90">{item.task}</h4>
                <p className="text-[9px] uppercase tracking-widest text-white/20 mt-1">{item.type} Mode</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={handleNext}
        className="w-full py-5 bg-purple-600 text-white font-bold rounded-full shadow-lg shadow-purple-500/20"
      >
        Use This Schedule
      </button>
    </motion.div>
  );

  const renderPermissions = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 py-12"
    >
      <div className="mb-12 text-center">
        <Shield size={48} className="mx-auto text-purple-400 mb-6" />
        <h2 className="text-4xl font-display font-bold text-gradient mb-4">Permissions</h2>
        <p className="text-white/40 text-sm max-w-xs mx-auto">ZenLock needs permission to help you manage your time.</p>
      </div>

      <div className="space-y-4 mb-12">
        {[
          { icon: Smartphone, title: 'Screen Time', desc: 'Used to show you how much time you spend on apps.' },
          { icon: Brain, title: 'App Blocker', desc: 'Allows the app to stop distracting apps.' },
          { icon: Scale, title: 'Alert Overlay', desc: 'Shows helpful alerts while you are using other apps.' }
        ].map((p, idx) => (
          <div key={idx} className="glass-card p-5 border-white/5 flex items-center gap-5">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
              <p.icon size={24} />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-bold">{p.title}</h4>
              <p className="text-[11px] text-white/30">{p.desc}</p>
            </div>
            <div className="w-6 h-6 rounded-full border-2 border-green-500 flex items-center justify-center">
              <Check size={14} className="text-green-500" />
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={handleNext}
        className="w-full py-5 bg-white text-black font-bold rounded-full"
      >
        Grant All Clearances
      </button>
    </motion.div>
  );

  const renderBlocking = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1"
    >
      <div className="mb-12 text-center">
        <Lock size={48} className="mx-auto text-red-400 mb-6" />
        <h2 className="text-4xl font-display font-bold text-gradient mb-4">Blocked Apps</h2>
        <p className="text-white/40 text-sm">These apps will be limited during your focus time.</p>
      </div>

      <div className="space-y-4 mb-12">
        {config.distractingApps.map(appId => {
          const app = MOCK_APPS.find(a => a.id === appId);
          return (
            <div key={appId} className="glass-card p-5 border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-2xl">{app?.icon}</span>
                <span className="font-bold text-white/80">{app?.name}</span>
              </div>
              <div className="flex items-center gap-2">
                 <span className="text-[10px] uppercase font-bold text-white/20">Limit:</span>
                 <span className="text-[10px] font-bold text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full">30m/day</span>
              </div>
            </div>
          );
        })}
      </div>

      <button 
        onClick={handleNext}
        className="w-full py-5 bg-purple-600 text-white font-bold rounded-full"
      >
        Finish Setup
      </button>
    </motion.div>
  );

  const renderPreview = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-1 flex flex-col items-center justify-center"
    >
      <div className="w-full max-w-[280px] aspect-[9/19] glass-card rounded-[40px] border-white/10 p-4 shadow-2xl relative overflow-hidden bg-[#0D0D0D]">
        <div className="absolute inset-x-0 top-0 h-6 flex justify-center items-center">
          <div className="w-16 h-4 bg-black rounded-full" />
        </div>
        
        <div className="mt-12 text-center h-full flex flex-col">
          <p className="text-[8px] uppercase tracking-widest text-white/20 mb-2">Simulating Block Session</p>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="w-24 h-24 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin mb-6" />
            <Shield size={32} className="text-red-500 mb-4" />
            <h5 className="text-lg font-bold mb-2">App Locked</h5>
            <p className="text-[10px] text-white/40 px-6">You're in a scheduled focused session. Instagram is currently blocked.</p>
          </div>
          <div className="mt-auto mb-12 p-3 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-[8px] text-white/40 leading-relaxed italic">"Focus on being productive instead of busy."</p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <h3 className="text-xl font-bold mb-2">Setup Ready</h3>
        <p className="text-sm text-white/40 mb-8">The app blocker is ready to help you.</p>
        <button 
          onClick={handleNext}
          className="px-12 py-4 bg-white text-black font-bold rounded-full"
        >
          Finish
        </button>
      </div>
    </motion.div>
  );

  const renderFinal = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex-1 flex flex-col items-center justify-center text-center py-12"
    >
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 12 }}
        className="w-32 h-32 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-12 border-2 border-green-500/40"
      >
        <Sparkles size={64} />
      </motion.div>
      <h2 className="text-5xl font-display font-bold text-gradient mb-6">Ready to Go</h2>
      <p className="text-white/40 text-lg max-w-xs mb-12">
        Your new daily schedule is set up and ready to use.
      </p>
      <button 
        onClick={handleNext}
        className="w-full py-6 bg-gradient-to-r from-purple-600 to-blue-500 text-white text-xl font-bold rounded-2xl shadow-2xl shadow-purple-500/20 flex items-center justify-center gap-4 group"
      >
        🚀 Start My Day
        <ChevronRight className="group-hover:translate-x-2 transition-transform" />
      </button>
    </motion.div>
  );

  return (
    <div className="min-h-[85vh] flex flex-col relative">
      {(step !== 'WELCOME' && step !== 'FINAL') && (
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={handlePrev}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/40 hover:text-white"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/5">
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest leading-none">ZenLock v1.0.0</span>
          </div>
        </div>
      )}

      <div className="flex-1">
        <AnimatePresence mode="wait">
          {step === 'WELCOME' && renderWelcome()}
          {step === 'TEMPLATE' && renderTemplateSelector()}
          {step === 'QUESTIONS' && renderQuestions()}
          {step === 'SCHEDULE' && renderSchedulePreview()}
          {step === 'PERMISSIONS' && renderPermissions()}
          {step === 'BLOCKING' && renderBlocking()}
          {step === 'FINAL' && renderFinal()}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex justify-center gap-1.5">
        {['WELCOME', 'TEMPLATE', 'QUESTIONS', 'SCHEDULE', 'PERMISSIONS', 'BLOCKING', 'FINAL'].map((s, idx) => (
          <div 
            key={s}
            className={`h-1 rounded-full transition-all duration-500 ${
              step === s ? 'w-8 bg-purple-500' : 'w-2 bg-white/10'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
