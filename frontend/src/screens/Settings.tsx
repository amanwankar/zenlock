import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {Shield, Smartphone, Info, ArrowLeft, Plus, X, Lock, CheckCircle2, Activity, Layout, Fingerprint, Palette, Trash2, Save, LogIn, LogOut, Cloud, CloudOff } from 'lucide-react';
import { AppConfig, AppTheme } from '../types';
import { PRESET_THEMES } from '../constants';
import { User } from 'firebase/auth';

interface SettingsProps {
  apps: AppConfig[];
  onToggleApp: (id: string) => void;
  onAddApp: (app: Omit<AppConfig, 'id' | 'usedTime'>) => void;
  onBack: () => void;
  onNavigate: (screen: any) => void;
  permissions: { usage: boolean; accessibility: boolean; overlay: boolean };
  onUpdatePermission: (id: string, status: boolean) => void;
  activeTheme: AppTheme;
  customThemes: AppTheme[];
  onSelectTheme: (theme: AppTheme) => void;
  onSaveTheme: (theme: AppTheme) => void;
  onDeleteTheme: (themeId: string) => void;
  user: User | null;
  onSignIn: () => void;
  onSignOut: () => void;
}

export function Settings({ 
  apps, 
  onToggleApp, 
  onAddApp, 
  onBack, 
  onNavigate, 
  permissions, 
  onUpdatePermission,
  activeTheme,
  customThemes,
  onSelectTheme,
  onSaveTheme,
  onDeleteTheme,
  user,
  onSignIn,
  onSignOut
}: SettingsProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showThemeCreator, setShowThemeCreator] = useState(false);
  const [newAppName, setNewAppName] = useState('');
  const [newAppLimit, setNewAppLimit] = useState('30');
  const [newAppIcon, setNewAppIcon] = useState('📱');

  const [customThemeName, setCustomThemeName] = useState('My Concept');
  const [customPrimary, setCustomPrimary] = useState('#9333ea');
  const [customSecondary, setCustomSecondary] = useState('#3b82f6');
  const [customBg, setCustomBg] = useState('#0D0D0D');
  const [customAccent, setCustomAccent] = useState('#f97316');

  const [themeError, setThemeError] = useState<string | null>(null);

  const isValidHex = (hex: string) => /^#([A-Fa-f0-9]{3}){1,2}$/.test(hex);

  const handleCreateTheme = () => {
    if (!customThemeName.trim()) {
      setThemeError('Theme name required');
      return;
    }
    if (!isValidHex(customPrimary) || !isValidHex(customSecondary) || !isValidHex(customBg) || !isValidHex(customAccent)) {
      setThemeError('Invalid color (Hex code required)');
      return;
    }

    setThemeError(null);
    const newTheme: AppTheme = {
      id: `custom-${Date.now()}`,
      name: customThemeName,
      primary: customPrimary,
      secondary: customSecondary,
      background: customBg,
      accent: customAccent,
      isCustom: true
    };
    onSaveTheme(newTheme);
    setShowThemeCreator(false);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppName.trim()) return;
    
    onAddApp({
      name: newAppName,
      category: 'Custom',
      icon: newAppIcon,
      isBlocked: true,
      timeLimit: parseInt(newAppLimit) || 30,
    });
    
    setNewAppName('');
    setShowAddForm(false);
  };

  return (
    <div className="max-w-md mx-auto h-full flex flex-col pt-8 pb-32">
      <div className="flex items-center gap-4 mb-12">
        <button 
          onClick={onBack}
          className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-white/50 hover:text-white"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-3xl font-display font-bold text-gradient leading-tight">Applock</h1>
          <p className="text-white/40 text-[10px] uppercase tracking-[0.2em] font-bold mt-1">System Security & Display</p>
        </div>
      </div>

      <div className="glass-card p-6 bg-purple-500/5 mb-8 border-purple-500/20">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0">
            {user ? <Cloud size={20} className="text-purple-400" /> : <CloudOff size={20} className="text-white/20" />}
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-white mb-1">
              {user ? `Synced as ${user.displayName || user.email}` : 'Cloud Backup: Offline'}
            </h3>
            <p className="text-xs text-white/40 leading-relaxed mb-4">
              {user 
                ? 'Your schedules, apps, and themes are backed up to the ZenLock cloud.' 
                : 'Sign in to sync your routines across devices and prevent data loss.'}
            </p>
            {user ? (
              <button 
                onClick={onSignOut}
                className="w-full py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <LogOut size={14} />
                Sign Out
              </button>
            ) : (
              <button 
                onClick={onSignIn}
                className="w-full py-2.5 bg-purple-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-purple-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-900/20"
              >
                <LogIn size={14} />
                Sync with Cloud
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="glass-card p-6 bg-primary/5 mb-8 border-primary/20">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <Shield size={20} className="text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-white mb-1">App Blocker: On</h3>
            <p className="text-xs text-white/40 leading-relaxed mb-4">
              Real-time app monitoring is enabled. Your schedule and limits are currently active.
            </p>
            <button 
              onClick={() => onNavigate('app-control')}
              className="w-full py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
            >
              <Smartphone size={14} />
              Manage Apps
            </button>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xs font-bold uppercase tracking-widest text-white/30 px-2 mb-4">Permissions Setup</h2>
        <div className="space-y-3">
          {[
            { id: 'usage', title: 'Usage Access', desc: 'Monitor screen time.', icon: Activity, status: permissions.usage },
            { id: 'accessibility', title: 'Accessibility', desc: 'Detect app launches.', icon: Fingerprint, status: permissions.accessibility },
            { id: 'overlay', title: 'Overlay Sync', desc: 'Show focus screens.', icon: Layout, status: permissions.overlay },
          ].map(p => (
            <div key={p.id} className="glass-card p-4 border-white/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                <p.icon size={18} className={p.status ? 'text-green-400' : 'text-white/20'} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold">{p.title}</h4>
                  <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full ${p.status ? 'bg-green-500/10 text-green-400' : 'bg-orange-500/10 text-orange-400'}`}>
                    {p.status ? 'Granted' : 'Target Offline'}
                  </span>
                </div>
                {!p.status && (
                  <button 
                    onClick={() => onUpdatePermission(p.id, true)}
                    className="mt-3 w-full py-2 bg-white text-black text-[10px] font-bold rounded-lg uppercase tracking-widest active:scale-95 transition-all"
                  >
                    Allow Permission
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-12">
        <div className="flex justify-between items-center px-2 mb-6">
          <h2 className="text-xs font-bold uppercase tracking-widest text-white/30">App Themes</h2>
          <button 
            onClick={() => setShowThemeCreator(true)}
            className="text-primary hover:text-primary/70 transition-colors text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5"
          >
            <Plus size={12} />
            New Theme
          </button>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {[...PRESET_THEMES, ...customThemes].map(t => (
            <button
              key={t.id}
              onClick={() => onSelectTheme(t)}
              className={`glass-card p-3 text-left border-white/[0.03] relative group overflow-hidden ${activeTheme.id === t.id ? 'ring-2 ring-primary ring-inset' : ''}`}
            >
              <div 
                className="absolute top-0 right-0 w-12 h-12 rotate-45 translate-x-6 -translate-y-6 opacity-40 group-hover:opacity-100 transition-opacity"
                style={{ background: `linear-gradient(to bottom, ${t.primary}, ${t.secondary})` }}
              />
              <p className={`text-[10px] font-bold truncate mb-1 pr-4 ${activeTheme.id === t.id ? 'text-primary' : 'text-white/60'}`}>
                {t.name}
              </p>
              <div className="flex gap-1">
                <div className="w-4 h-1 rounded-full" style={{ backgroundColor: t.primary }} />
                <div className="w-4 h-1 rounded-full" style={{ backgroundColor: t.secondary }} />
                <div className="w-4 h-1 rounded-full" style={{ backgroundColor: t.accent }} />
              </div>
              {t.isCustom && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteTheme(t.id);
                  }}
                  className="absolute bottom-2 right-2 p-1 text-white/10 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={10} />
                </button>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center px-2 mb-2">
           <h2 className="text-xs font-bold uppercase tracking-widest text-white/30">Blocked Apps</h2>
           <button 
             onClick={() => setShowAddForm(true)}
             className="flex items-center gap-1.5 text-purple-400 hover:text-purple-300 transition-colors text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20"
           >
             <Plus size={12} />
             Add App
           </button>
        </div>
        
        {apps.map((app) => (
          <motion.div
            key={app.id}
            whileHover={{ scale: 1.01 }}
            className={`glass-card p-4 border-white/[0.03] ${app.isBlocked ? 'bg-white/[0.04]' : 'bg-transparent'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl glass-card flex items-center justify-center text-2xl shadow-xl shadow-black/20">
                  {app.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-white/90">{app.name}</h3>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold font-sans">{app.category}</p>
                </div>
              </div>

              <button
                onClick={() => onToggleApp(app.id)}
                className={`w-14 h-8 rounded-full relative transition-all duration-500 ${
                  app.isBlocked ? 'bg-purple-600 shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'bg-white/10'
                }`}
              >
                <motion.div
                  animate={{ x: app.isBlocked ? 26 : 4 }}
                  className="absolute top-1 w-6 h-6 rounded-full bg-white shadow-xl"
                />
              </button>
            </div>

            {app.timeLimit && (
              <div className="mt-4 pt-4 border-t border-white/5">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-[9px] text-white/30 uppercase font-bold tracking-widest">
                    Daily Usage: {app.usedTime}m / {app.timeLimit}m
                  </span>
                  {app.usedTime >= app.timeLimit && (
                    <span className="flex items-center gap-1 text-[9px] text-red-500 uppercase font-bold tracking-widest">
                      <Lock size={10} /> Limit Reached
                    </span>
                  )}
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((app.usedTime / app.timeLimit) * 100, 100)}%` }}
                    className={`h-full rounded-full ${
                      app.usedTime >= app.timeLimit 
                        ? 'bg-gradient-to-r from-red-600 to-orange-500' 
                        : 'bg-gradient-to-r from-purple-600 to-blue-500'
                    }`}
                  />
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showThemeCreator && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-sm glass-card p-8 bg-[#0D0D0D] border-white/10"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-xl font-display font-bold">Concept Creator</h3>
                  <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mt-1">Design your neural interface</p>
                </div>
                <button 
                  onClick={() => setShowThemeCreator(false)}
                  className="text-white/20 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6">
                {themeError && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl"
                  >
                    <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">{themeError}</p>
                  </motion.div>
                )}
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/30 mb-2 block">Theme Name</label>
                  <input 
                    type="text" 
                    value={customThemeName}
                    onChange={(e) => setCustomThemeName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-primary outline-none transition-colors"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/30 mb-2 block">Primary Color</label>
                    <div className="flex gap-2">
                       <input 
                        type="color" 
                        value={customPrimary}
                        onChange={(e) => setCustomPrimary(e.target.value)}
                        className="w-10 h-10 rounded-lg bg-transparent border-none p-0 cursor-pointer"
                      />
                      <input 
                        type="text" 
                        value={customPrimary}
                        onChange={(e) => setCustomPrimary(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-[10px] uppercase font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/30 mb-2 block">Secondary Color</label>
                    <div className="flex gap-2">
                       <input 
                        type="color" 
                        value={customSecondary}
                        onChange={(e) => setCustomSecondary(e.target.value)}
                        className="w-10 h-10 rounded-lg bg-transparent border-none p-0 cursor-pointer"
                      />
                      <input 
                        type="text" 
                        value={customSecondary}
                        onChange={(e) => setCustomSecondary(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-[10px] uppercase font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/30 mb-2 block">Background</label>
                    <div className="flex gap-2">
                       <input 
                        type="color" 
                        value={customBg}
                        onChange={(e) => setCustomBg(e.target.value)}
                        className="w-10 h-10 rounded-lg bg-transparent border-none p-0 cursor-pointer"
                      />
                      <input 
                        type="text" 
                        value={customBg}
                        onChange={(e) => setCustomBg(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-[10px] uppercase font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/30 mb-2 block">Accent Color</label>
                    <div className="flex gap-2">
                       <input 
                        type="color" 
                        value={customAccent}
                        onChange={(e) => setCustomAccent(e.target.value)}
                        className="w-10 h-10 rounded-lg bg-transparent border-none p-0 cursor-pointer"
                      />
                      <input 
                        type="text" 
                        value={customAccent}
                        onChange={(e) => setCustomAccent(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-[10px] uppercase font-mono"
                      />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleCreateTheme}
                  className="w-full py-4 bg-primary text-white font-bold rounded-full hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-2 mt-4"
                >
                  <Save size={18} />
                  Save Theme
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-sm glass-card p-8 bg-[#121212] border-white/10"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-display font-bold">Restrict App</h3>
                <button 
                  onClick={() => setShowAddForm(false)}
                  className="text-white/20 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-6">
                <div>
                  <label className="text-[10px] uppercase tracking-widest font-bold text-white/30 mb-2 block">App Name</label>
                  <input 
                    type="text" 
                    value={newAppName}
                    onChange={(e) => setNewAppName(e.target.value)}
                    placeholder="e.g., Netflix"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-purple-500 outline-none transition-colors"
                    autoFocus
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/30 mb-2 block">Icon (Emoji)</label>
                    <input 
                      type="text" 
                      value={newAppIcon}
                      onChange={(e) => setNewAppIcon(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-purple-500 outline-none text-center text-xl"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest font-bold text-white/30 mb-2 block">Daily Limit (Min)</label>
                    <input 
                      type="number" 
                      value={newAppLimit}
                      onChange={(e) => setNewAppLimit(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white focus:border-purple-500 outline-none"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-all shadow-xl shadow-white/5 mt-4"
                >
                  Add to Block List
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex flex-col gap-4">
        <button 
          onClick={() => {
            if (confirm('Are you sure you want to reset the app? This will clear your current settings.')) {
              localStorage.removeItem('onboarding_completed');
              window.location.reload();
            }
          }}
          className="w-full py-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-red-500/20 transition-all flex items-center justify-center gap-2"
        >
          <X size={14} />
          Reset App
        </button>
      </div>

      <div className="mt-12 p-8 glass-card border-dashed border-white/10 text-center flex flex-col items-center">
         <Smartphone size={32} className="text-white/10 mb-4" />
         <p className="text-[10px] uppercase tracking-widest font-bold text-white/20 mb-2">App Blocker: Active</p>
         <div className="flex items-center gap-2 text-primary text-[10px] font-bold uppercase tracking-widest">
           <CheckCircle2 size={12} />
           System Ready
         </div>
      </div>
    </div>
  );
}
