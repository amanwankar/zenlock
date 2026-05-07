import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Plus, ArrowLeft, Bell, Layers, ChevronRight } from 'lucide-react';
import { LIFESTYLE_TEMPLATES, STATUS_COLORS } from '../constants';

import { ActivityBlock, LifestyleTemplate } from '../types';

export function Timeline({ 
  onBack, 
  timeline, 
  onSelectActivity,
  onSwitchTemplate 
}: { 
  onBack: () => void, 
  timeline: ActivityBlock[], 
  onSelectActivity?: (block: ActivityBlock) => void,
  onSwitchTemplate?: (template: LifestyleTemplate) => void
}) {
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  const [showTemplates, setShowTemplates] = useState(false);

  const isCurrentBlock = (startTime: string, endTime: string) => {
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    
    const startMinute = startH * 60 + startM;
    const endMinute = endH * 60 + endM;
    
    return currentTime >= startMinute && currentTime < endMinute;
  };

  const getDuration = (start: string, end: string) => {
    const [sH, sM] = start.split(':').map(Number);
    const [eH, eM] = end.split(':').map(Number);
    const diff = (eH * 60 + eM) - (sH * 60 + sM);
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    return hours > 0 ? `${hours}h ${mins > 0 ? mins+'m' : ''}` : `${mins}m`;
  };

  return (
    <div className="max-w-md mx-auto h-full flex flex-col pt-8 pb-32">
      <div className="flex items-center gap-4 mb-4">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/50 hover:text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-gradient">My Schedule</h1>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] font-bold mt-1">My Time Table</p>
          </div>
          <button 
            onClick={() => setShowTemplates(!showTemplates)}
            className={`w-10 h-10 rounded-xl transition-all flex items-center justify-center ${showTemplates ? 'bg-primary text-white' : 'glass-card text-white/40'}`}
          >
            <Layers size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showTemplates && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-8"
          >
            <div className="grid grid-cols-1 gap-2 pt-4">
              <p className="text-[10px] text-white/20 uppercase tracking-widest font-bold px-2 mb-2">Select Schedule</p>
              {LIFESTYLE_TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    onSwitchTemplate?.(t);
                    setShowTemplates(false);
                  }}
                  className="glass-card p-4 flex items-center gap-4 hover:bg-white/5 transition-all text-left group border-white/5"
                >
                  <span className="text-2xl">{t.icon}</span>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-white mb-0.5">{t.name}</h4>
                    <p className="text-[9px] text-white/30 leading-tight">{t.description}</p>
                  </div>
                  <ChevronRight size={14} className="text-white/10 group-hover:text-primary transition-colors" />
                </button>
              ))}
            </div>
            <div className="h-px bg-white/5 w-full mt-8" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Flow Score Feature Card */}
      {timeline.length > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card mb-8 bg-gradient-to-br from-primary/10 to-blue-500/10 border-primary/20 p-6 flex items-center justify-between"
        >
          <div>
            <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold mb-1">Today's Progress</p>
            <h2 className="text-xl font-display font-bold text-white">Daily Score</h2>
          </div>
          <div className="text-right">
            <span className="text-4xl font-display font-black text-primary">94</span>
            <span className="text-white/20 text-xs ml-1 font-bold">/100</span>
          </div>
        </motion.div>
      )}

      <div className="flex-1 relative pl-8">
        {/* Timeline Axis */}
        <div className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-white/5" />

        <div className="space-y-4 pb-12">
          {timeline.length > 0 ? (
            timeline.map((block) => {
              const active = isCurrentBlock(block.startTime, block.endTime);
              return (
                <motion.div
                  key={block.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="relative group cursor-pointer"
                  onClick={() => setSelectedBlock(selectedBlock === block.id ? null : block.id)}
                >
                  {/* Timeline Dot */}
                  <div 
                    className={`absolute -left-[29px] top-6 w-4 h-4 rounded-full border-2 border-[#0D0D0D] z-10 shadow-lg transition-all ${active ? 'scale-125 animate-pulse' : 'group-hover:scale-110'}`}
                    style={{ 
                      backgroundColor: active ? '#fff' : STATUS_COLORS[block.status],
                      boxShadow: active ? '0 0 15px rgba(255,255,255,0.5)' : `0 0 10px ${STATUS_COLORS[block.status]}30`
                    }}
                  />
                  
                  <div className={`glass-card p-5 group-hover:bg-white/[0.06] transition-all border-white/5 bg-white/[0.02] ${active ? 'bg-white/[0.08] border-primary/20 ring-1 ring-primary/10' : ''} ${selectedBlock === block.id ? 'ring-2 ring-primary/40' : ''}`}>
                    <div className="flex items-center justify-between mb-2">
                       <div className="flex items-center gap-3">
                        <span className={`text-[11px] font-bold tracking-widest ${active ? 'text-primary' : 'text-white/30'}`}>
                          {block.startTime} — {block.endTime}
                        </span>
                        <span className="text-[10px] text-white/10 font-bold uppercase tracking-widest">
                          {getDuration(block.startTime, block.endTime)}
                        </span>
                       </div>
                       {active && (
                         <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-primary/20 text-primary text-[8px] font-bold uppercase tracking-widest animate-pulse">
                           <div className="w-1 h-1 rounded-full bg-primary" />
                           Live Session
                         </div>
                       )}
                    </div>
                    
                    <div className="flex items-start justify-between">
                      <h3 className={`text-lg font-display font-semibold tracking-tight leading-tight ${active ? 'text-white' : 'text-white/70'}`}>
                        {block.title}
                      </h3>
                      <div className={`text-[9px] px-2 py-0.5 rounded-full uppercase tracking-widest font-black ${block.status === 'productive' ? 'bg-green-500/10 text-green-400' : 'bg-white/5 text-white/30'}`}>
                        {block.status === 'productive' ? 'Work Mode' : 'Break Time'}
                      </div>
                    </div>

                    <AnimatePresence>
                      {selectedBlock === block.id && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden mt-4 pt-4 border-t border-white/5"
                        >
                          <div className="mb-4">
                            <p className="text-[10px] text-white/20 uppercase tracking-widest font-bold mb-2">Apps Locked</p>
                            <div className="flex flex-wrap gap-2">
                              {block.blockedAppIds.length > 0 ? block.blockedAppIds.map(appId => (
                                <span key={appId} className="px-2 py-1 rounded-lg bg-red-500/10 text-red-400 text-[9px] font-bold border border-red-500/10">
                                  {appId === 'all' ? 'FULL LOCKDOWN' : appId.toUpperCase()}
                                </span>
                              )) : (
                                <span className="px-2 py-1 rounded-lg bg-white/5 text-white/30 text-[9px] font-bold">UNRESTRICTED</span>
                              )}
                            </div>
                          </div>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectActivity?.(block);
                              setSelectedBlock(null);
                            }}
                            className="w-full py-3 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                          >
                            <Bell size={12} />
                            Start This Activity
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })
          ) : (
             <div className="py-20 text-center flex flex-col items-center gap-4">
               <Calendar size={32} className="text-white/10" />
               <p className="text-xs text-white/20 uppercase tracking-widest font-bold">No Schedule Planned</p>
               <button 
                  onClick={() => setShowTemplates(true)}
                  className="px-6 py-3 bg-white/5 rounded-2xl text-primary text-[10px] font-bold uppercase tracking-widest hover:bg-white/10"
                >
                  + Set Up Schedule
                </button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

