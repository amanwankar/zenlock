import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, Smartphone, Search, Filter, 
  Clock, ArrowLeft, Plus, Check, Timer, 
  Lock, AlertTriangle, Settings, Layout, 
  CheckCircle2, X, ChevronRight, Activity, Bell
} from 'lucide-react';
import { AppConfig } from '../types';

interface AppControlProps {
  apps: AppConfig[];
  onToggleApp: (id: string) => void;
  onUpdateLimit: (id: string, limit: number) => void;
  onUpdateWarningThreshold: (id: string, threshold: number) => void;
  onBack: () => void;
  permissions: { usage: boolean; accessibility: boolean; overlay: boolean };
  onUpdatePermission: (id: string, status: boolean) => void;
  onScanApps?: () => void;
  isScanning?: boolean;
  isStrictMode: boolean;
  onToggleStrictMode: () => void;
  notificationSettings: { seventyFive: boolean; oneHundred: boolean };
  onUpdateNotificationSettings: (settings: { seventyFive: boolean; oneHundred: boolean }) => void;
}

export function AppControl({ 
  apps, 
  onToggleApp, 
  onUpdateLimit, 
  onUpdateWarningThreshold, 
  onBack, 
  permissions, 
  onUpdatePermission, 
  onScanApps, 
  isScanning, 
  isStrictMode, 
  onToggleStrictMode,
  notificationSettings,
  onUpdateNotificationSettings
}: AppControlProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'blocking' | 'scanner' | 'permissions'>('dashboard');
  const [filterCategory, setFilterCategory] = useState<string | null>(null);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);

  const categories = useMemo(() => Array.from(new Set(apps.map(a => a.category))), [apps]);

  const filteredApps = useMemo(() => {
    return apps.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !filterCategory || app.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [apps, searchTerm, filterCategory]);

  const controlledApps = useMemo(() => apps.filter(app => app.isBlocked), [apps]);

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-4 bg-primary/5">
          <p className="text-[10px] uppercase font-bold text-white/30 mb-1">Apps Managed</p>
          <p className="text-2xl font-display font-bold">{controlledApps.length}</p>
        </div>
        <div className="glass-card p-4 bg-secondary/5">
          <p className="text-[10px] uppercase font-bold text-white/30 mb-1">Total Usage</p>
          <p className="text-2xl font-display font-bold">
            {controlledApps.reduce((acc, curr) => acc + curr.usedTime, 0)}m
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-white/30 px-2">Live Status</h2>
        {controlledApps.length === 0 ? (
          <div className="glass-card p-8 text-center border-dashed border-white/10">
            <Smartphone size={32} className="mx-auto text-white/10 mb-4" />
            <p className="text-sm text-white/30">No apps currently under control.</p>
            <button 
              onClick={() => setActiveTab('scanner')}
              className="mt-4 text-xs font-bold text-purple-400 hover:text-purple-300"
            >
              + Add Apps from Scanner
            </button>
          </div>
        ) : (
          controlledApps.map(app => {
            const limit = app.timeLimit || 30;
            const percentage = (app.usedTime / limit) * 100;
            const isNearLimit = percentage >= 80 && percentage < 100;
            const isOverLimit = percentage >= 100;

            return (
              <motion.div 
                key={app.id}
                layout
                className={`glass-card p-4 border-white/[0.03] ${isOverLimit ? 'bg-red-500/5 border-red-500/20' : ''}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{app.icon}</span>
                    <div>
                      <h4 className="text-sm font-bold">{app.name}</h4>
                      <p className="text-[10px] text-white/30">{app.category}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isOverLimit ? 'bg-red-500/20 text-red-400' : 
                      isNearLimit ? 'bg-orange-500/20 text-orange-400' : 
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {isOverLimit ? 'LOCKED' : isNearLimit ? 'WARNING' : 'SAFE'}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-[9px] font-bold uppercase tracking-widest text-white/30">
                    <span>{app.usedTime}m used</span>
                    <span>{limit}m limit</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(percentage, 100)}%` }}
                      className={`h-full rounded-full ${
                        isOverLimit ? 'bg-red-500' : isNearLimit ? 'bg-orange-500' : 'bg-green-500'
                      }`}
                    />
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                   <div className="flex items-center gap-2">
                     <Timer size={12} className="text-white/20" />
                     <span className="text-[10px] text-white/40">Limit active</span>
                   </div>
                   <button 
                    onClick={() => setEditingAppId(app.id)}
                    className="text-[9px] font-bold uppercase tracking-widest text-purple-400"
                   >
                     Change Time
                   </button>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      <div className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-white/30 px-2">Top Distractors</h2>
        <div className="glass-card p-4 space-y-4">
          {apps
            .filter(a => ['Social', 'Entertainment'].includes(a.category))
            .sort((a, b) => b.usedTime - a.usedTime)
            .slice(0, 3)
            .map(app => (
              <div key={app.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{app.icon}</span>
                  <span className="text-xs font-medium text-white/60">{app.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-red-500/50" 
                      style={{ width: `${(app.usedTime / 60) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-white/30">{app.usedTime}m</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );

  const renderAppBlock = () => (
    <div className="space-y-8">
      <div className="glass-card p-6 bg-red-500/5 border-red-500/20 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
          <Shield size={64} />
        </div>
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold">Blocking Mode</h3>
            <p className="text-xs text-white/40 max-w-[200px]">How strict should the app blocker be?</p>
          </div>
          <button 
            onClick={onToggleStrictMode}
            className={`w-12 h-6 rounded-full p-1 transition-colors ${isStrictMode ? 'bg-red-500 shadow-lg shadow-red-500/20' : 'bg-white/10'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isStrictMode ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>
        
        <div className="mt-4 p-3 rounded-xl bg-white/[0.03] border border-white/5">
          <p className="text-[10px] text-white/40 leading-tight">
            {isStrictMode 
              ? "STRICT MODE ACTIVE: All distracted apps are completely locked during focus sessions. No bypass allowed."
              : "NORMAL MODE: You'll be warned when using distracted apps, but can choose to bypass for essentials."}
          </p>
        </div>
      </div>

      <div className="glass-card p-6 bg-white/[0.02] border-white/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
            <Bell size={16} className="text-orange-500" />
          </div>
          <div>
            <h3 className="text-sm font-bold">Limit Notifications</h3>
            <p className="text-[10px] text-white/20 uppercase tracking-widest leading-relaxed">System-level alerts</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-white/60">Warning (75%)</span>
              <span className="text-[10px] text-white/20 max-w-[180px]">Notify when app usage reaches 75% of daily limit</span>
            </div>
            <button 
              onClick={() => onUpdateNotificationSettings({ ...notificationSettings, seventyFive: !notificationSettings.seventyFive })}
              className={`w-10 h-5 rounded-full p-1 transition-colors ${notificationSettings.seventyFive ? 'bg-orange-500' : 'bg-white/10'}`}
            >
              <div className={`w-3 h-3 bg-white rounded-full transition-transform ${notificationSettings.seventyFive ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-white/60">Critical (100%)</span>
              <span className="text-[10px] text-white/20 max-w-[180px]">Notify when app limit is strictly reached</span>
            </div>
            <button 
              onClick={() => onUpdateNotificationSettings({ ...notificationSettings, oneHundred: !notificationSettings.oneHundred })}
              className={`w-10 h-5 rounded-full p-1 transition-colors ${notificationSettings.oneHundred ? 'bg-red-500' : 'bg-white/10'}`}
            >
              <div className={`w-3 h-3 bg-white rounded-full transition-transform ${notificationSettings.oneHundred ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-white/30 px-2 flex items-center justify-between">
          Focused Sessions
          <button className="text-purple-400 hover:text-purple-300 text-[10px]">+ New Session</button>
        </h2>
        
        {[
          { title: 'Focus Sprint', time: '09:00 - 12:00', apps: 5, active: true },
          { title: 'Sleep Hygiene', time: '22:00 - 07:00', apps: 12, active: false }
        ].map(schedule => (
          <div key={schedule.title} className="glass-card p-5 border-white/5 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold mb-1">{schedule.title}</h4>
              <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">{schedule.time} • {schedule.apps} Apps</p>
            </div>
            <div className={`w-12 h-6 rounded-full p-1 transition-colors ${schedule.active ? 'bg-primary' : 'bg-white/10'}`}>
              <div className={`w-4 h-4 bg-white rounded-full transition-transform ${schedule.active ? 'translate-x-6' : 'translate-x-0'}`} />
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-white/30 px-2">My Blocked Apps</h2>
        <div className="flex flex-wrap gap-2">
          {controlledApps.map(app => (
            <div key={app.id} className="glass-card px-3 py-2 border-white/5 flex items-center gap-2">
              <span className="text-sm">{app.icon}</span>
              <span className="text-[10px] font-bold text-white/60">{app.name}</span>
              <button 
                onClick={() => onToggleApp(app.id)}
                className="text-white/20 hover:text-red-400 ml-1"
              >
                <X size={12} />
              </button>
            </div>
          ))}
          {controlledApps.length === 0 && (
            <p className="text-[10px] text-white/20 uppercase tracking-widest italic font-bold p-4 text-center w-full">
              No apps blocked yet
            </p>
          )}
        </div>
      </div>
    </div>
  );

  const renderScanner = () => (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <div className="flex gap-3">
          <div className="relative group flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search for apps..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-4 text-sm focus:border-primary/50 focus:bg-white/10 outline-none transition-all placeholder:text-white/10 shadow-inner"
            />
          </div>
          <button 
            onClick={onScanApps}
            disabled={isScanning}
            className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
              isScanning ? 'bg-purple-600/20 text-purple-400 animate-pulse' : 'bg-purple-600 text-white shadow-lg hover:shadow-purple-500/20 active:scale-95'
            }`}
          >
            <Activity size={20} className={isScanning ? 'animate-spin' : ''} />
          </button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-none">
          <button 
            onClick={() => setFilterCategory(null)}
            className={`px-5 py-2.5 rounded-xl text-[9px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
              !filterCategory ? 'bg-white text-black shadow-xl shadow-white/5' : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10'
            }`}
          >
            All Registry
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-[9px] font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                filterCategory === cat ? 'bg-white text-black shadow-xl shadow-white/5' : 'bg-white/5 text-white/40 border border-white/5 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isScanning ? (
        <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
          <div className="w-24 h-24 rounded-full border-4 border-purple-500/10 border-t-purple-500 animate-spin flex items-center justify-center">
            <Shield size={32} className="text-purple-500 animate-pulse" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-2">Deep Scanning...</h3>
            <p className="text-[10px] text-white/20 uppercase tracking-widest leading-relaxed max-w-[200px]">
              Accessing system registry and calculating launch signatures
            </p>
          </div>
          <div className="w-full max-w-[140px] h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
               animate={{ x: [-140, 140] }}
               transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
               className="w-1/2 h-full bg-gradient-to-r from-transparent via-purple-500 to-transparent"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filteredApps.length === 0 ? (
            <div className="col-span-2 py-12 flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                <Search size={32} className="text-white/20" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white/60 mb-2">No apps found</h3>
                <p className="text-[10px] text-white/20 uppercase tracking-widest leading-relaxed">
                  The registry seems empty for this filter.
                </p>
              </div>
              <button 
                onClick={onScanApps}
                className="px-8 py-4 bg-purple-600 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-2xl shadow-2xl shadow-purple-500/20 active:scale-95 transition-all"
              >
                Scan Registry
              </button>
            </div>
          ) : (
            filteredApps.map(app => (
              <motion.div 
              key={app.id} 
              layout
              className={`glass-card p-5 flex flex-col items-center text-center transition-all duration-500 relative group cursor-pointer border-white/[0.03] ${
                app.isBlocked 
                  ? 'bg-primary/10 border-primary/30 shadow-lg shadow-primary/10' 
                  : 'hover:bg-white/5 hover:border-white/10 shadow-none'
              }`}
               onClick={() => onToggleApp(app.id)}
            >
              {app.isBlocked && (
                <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center shadow-lg border border-white/20">
                  <Check size={12} strokeWidth={4} className="text-white" />
                </div>
              )}
              
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center text-3xl mb-4 transition-all duration-500 shadow-inner ${
                app.isBlocked ? 'bg-primary text-white scale-110 shadow-2xl rotate-3' : 'bg-white/5 text-white/10 group-hover:opacity-100 group-hover:scale-105'
              }`}>
                {app.icon}
              </div>

              <h4 className={`text-xs font-bold mb-1 transition-colors line-clamp-1 ${app.isBlocked ? 'text-white' : 'text-white/30'}`}>
                {app.name}
              </h4>
              <p className="text-[8px] text-white/20 uppercase tracking-widest font-bold font-mono">
                {app.category}
              </p>

              {app.isBlocked && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingAppId(app.id);
                  }}
                  className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 rounded-lg text-[8px] font-bold uppercase tracking-widest text-white/60 transition-all flex items-center justify-center gap-1.5"
                >
                  <Timer size={10} />
                  {app.timeLimit || 30}m
                </button>
              )}
            </motion.div>
          )))}
        </div>
      )}
    </div>
  );

  const renderPermissions = () => (
    <div className="space-y-6">
      <div className="glass-card p-6 border-purple-500/20 bg-purple-500/5">
        <Shield size={32} className="text-purple-400 mb-4" />
        <h3 className="text-lg font-bold mb-2">App Connection</h3>
        <p className="text-xs text-white/40 leading-relaxed">
          The app needs permission to see app usage and help you stay focused.
        </p>
      </div>

      <div className="space-y-3">
        {[
          { id: 'usage', title: 'Usage Access', desc: 'Required to calculate daily timers & aggregate stats', icon: Activity, status: permissions.usage },
          { id: 'accessibility', title: 'Accessibility Service', desc: 'Required to detect app transitions instantly', icon: Smartphone, status: permissions.accessibility },
          { id: 'overlay', title: 'Draw Over Apps', desc: 'Required to show the Focus Overlay when limits are hit', icon: Layout, status: permissions.overlay },
        ].map(p => (
          <div key={p.id} className="glass-card p-5 border-white/5">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                <p.icon size={20} className={p.status ? 'text-green-400' : 'text-white/20'} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-bold">{p.title}</h4>
                  <span className={`text-[9px] font-bold uppercase tracking-widest ${p.status ? 'text-green-400' : 'text-orange-400'}`}>
                    {p.status ? 'Granted' : 'Required'}
                  </span>
                </div>
                <p className="text-[10px] text-white/30 leading-snug mb-4">{p.desc}</p>
                {!p.status && (
                  <button 
                    onClick={() => onUpdatePermission(p.id, true)}
                    className="w-full py-2.5 bg-white text-black text-xs font-bold rounded-xl hover:bg-white/90 transition-colors"
                  >
                    Allow Access
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const editingApp = useMemo(() => apps.find(a => a.id === editingAppId), [editingAppId, apps]);

  const renderLimitEditor = () => (
    <AnimatePresence>
      {editingApp && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center p-4"
          onClick={() => setEditingAppId(null)}
        >
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="w-full max-w-sm glass-card p-8 bg-[#0D0D0D] border-white/10"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="text-4xl">{editingApp.icon}</span>
              <div>
                <h3 className="text-xl font-bold">{editingApp.name}</h3>
                <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Adjust Daily Limit</p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex justify-between items-end">
                <div className="text-left">
                   <p className="text-[8px] text-white/20 uppercase tracking-widest font-bold mb-1">Time Limit</p>
                   <span className="text-4xl font-display font-bold text-gradient">{editingApp.timeLimit || 30}m</span>
                </div>
                <div className="text-right">
                   <p className="text-[8px] text-white/20 uppercase tracking-widest font-bold mb-1">Warning Threshold</p>
                   <span className="text-2xl font-display font-bold text-orange-400">{editingApp.warningThreshold || 5}m</span>
                </div>
              </div>
              
              <div className="space-y-4">
                <label className="block text-[10px] text-white/40 uppercase font-bold tracking-widest">Set Time Limit</label>
                <input 
                  type="range"
                  min="5"
                  max="120"
                  step="5"
                  value={editingApp.timeLimit || 30}
                  onChange={(e) => onUpdateLimit(editingApp.id, parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] text-white/40 uppercase font-bold tracking-widest">Warning Before (min)</label>
                  <AlertTriangle size={12} className="text-orange-400" />
                </div>
                <input 
                  type="range"
                  min="1"
                  max="15"
                  step="1"
                  value={editingApp.warningThreshold || 5}
                  onChange={(e) => onUpdateWarningThreshold(editingApp.id, parseInt(e.target.value))}
                  className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
              </div>

              <button 
                onClick={() => setEditingAppId(null)}
                className="w-full py-4 bg-white text-black font-bold rounded-2xl shadow-xl shadow-white/5 active:scale-95 transition-all"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="max-w-md mx-auto h-full flex flex-col pt-4 pb-32">
      {renderLimitEditor()}
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/50 hover:text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-3xl font-display font-bold text-gradient">App Settings</h1>
          <p className="text-white/40 text-[10px] uppercase tracking-widest font-bold mt-1">Manage App Limits</p>
        </div>
      </div>

      <div className="flex gap-1 p-1 glass-card bg-white/5 rounded-2xl mb-8">
        {[
          { id: 'dashboard', label: 'Monitor', icon: Activity },
          { id: 'scanner', label: 'Scanner', icon: Search },
          { id: 'blocking', label: 'App Block', icon: Shield },
          { id: 'permissions', label: 'Sync', icon: Settings },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex flex-col items-center justify-center gap-1.5 py-3 rounded-xl text-[8px] font-bold uppercase tracking-widest transition-all duration-300 ${
              activeTab === tab.id 
                ? 'bg-white text-black shadow-lg scale-[1.02]' 
                : 'text-white/20 hover:text-white/50'
            }`}
          >
            <tab.icon size={12} />
            <span className="hidden xs:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto pr-1 scrollbar-thin">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'scanner' && renderScanner()}
            {activeTab === 'blocking' && renderAppBlock()}
            {activeTab === 'permissions' && renderPermissions()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
