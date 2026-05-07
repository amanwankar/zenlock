import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Info, X, Palette } from 'lucide-react';
import { Screen, AppConfig, LifestyleTemplate, ActivityBlock, AppTheme } from './types';
import { auth, signInWithGoogle, db, handleFirestoreError, OperationType } from './lib/firebase';
import { onAuthStateChanged, User, signOut } from 'firebase/auth';
import { setDoc, doc, getDoc } from 'firebase/firestore';
import { Navigation } from './components/Navigation';
import { Home } from './screens/Home';
import { Timeline } from './screens/Timeline';
import { Stats } from './screens/Stats';
import { FocusMode } from './screens/FocusMode';
import { BlockedScreen } from './screens/BlockedScreen';
import { LockScreen } from './screens/LockScreen';
import { Settings } from './screens/Settings';
import { Onboarding } from './screens/Onboarding';
import { AppControl } from './screens/AppControl';
import { PermissionProtocol } from './screens/PermissionProtocol';
import { AppLimitOverlay } from './components/AppLimitOverlay';
import { FloatingTimer } from './components/FloatingTimer';
import { MOCK_APPS, MOCK_TIMELINE, PRESET_THEMES } from './constants';
import { useInterval } from './hooks/useInterval';

export default function App() {
  const [theme, setTheme] = useState<AppTheme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('app_theme');
      if (saved) return JSON.parse(saved);
    }
    return PRESET_THEMES[0];
  });
  const [user, setUser] = useState<User | null>(null);
  const [streak, setStreak] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('user_streak');
      return saved ? parseInt(saved) : 12; // Start with 12 if new
    }
    return 12;
  });
  const [isStrictMode, setIsStrictMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('is_strict_mode') === 'true';
    }
    return false;
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Sync preferences from Firestore
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            if (data.isStrictMode !== undefined) setIsStrictMode(data.isStrictMode);
            if (data.streak !== undefined) setStreak(data.streak);
          } else {
            // Initialize user profile
            await setDoc(doc(db, 'users', currentUser.uid), {
              uid: currentUser.uid,
              email: currentUser.email,
              isStrictMode: isStrictMode,
              streak: streak,
              productivityScore: 0,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString()
            });
          }
        } catch (error) {
          console.error("Error syncing user data:", error);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // Update Firestore when isStrictMode changes
  useEffect(() => {
    if (user) {
      const updateRef = async () => {
        try {
          await setDoc(doc(db, 'users', user.uid), {
            isStrictMode,
            updatedAt: new Date().toISOString()
          }, { merge: true });
        } catch (error) {
          handleFirestoreError(error, OperationType.UPDATE, `users/${user.uid}`);
        }
      };
      updateRef();
    }
  }, [isStrictMode, user]);

  const [customThemes, setCustomThemes] = useState<AppTheme[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('custom_themes');
      if (saved) return JSON.parse(saved);
    }
    return [];
  });

  // Apply theme variables
  React.useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--theme-bg', theme.background);
    root.style.setProperty('--theme-primary', theme.primary);
    root.style.setProperty('--theme-secondary', theme.secondary);
    root.style.setProperty('--theme-accent', theme.accent);
    localStorage.setItem('app_theme', JSON.stringify(theme));
  }, [theme]);

  const [currentScreen, setCurrentScreen] = useState<Screen>(() => {
    if (typeof window !== 'undefined') {
      const completed = localStorage.getItem('onboarding_completed');
      return completed ? 'dashboard' : 'onboarding';
    }
    return 'onboarding';
  });
  const [showFocusMode, setShowFocusMode] = useState(false);
  const [showBlocked, setShowBlocked] = useState(false);
  const [limitReachedApp, setLimitReachedApp] = useState<AppConfig | null>(null);
  const [showLockScreen, setShowLockScreen] = useState(false);
  const [apps, setApps] = useState<AppConfig[]>(MOCK_APPS);
  const [lifestyle, setLifestyle] = useState<LifestyleTemplate | null>(null);
  const [timeline, setTimeline] = useState<ActivityBlock[]>(MOCK_TIMELINE);
  const [isActivated, setIsActivated] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('onboarding_completed') === 'true';
    }
    return false;
  });
  const [permissions, setPermissions] = useState({
    usage: true,
    accessibility: false,
    overlay: false
  });
  const [showPermissions, setShowPermissions] = useState(false);
  const [activeNotification, setActiveNotification] = useState<{ id: string; app?: AppConfig; message: string } | null>(null);
  const [notifiedTasks, setNotifiedTasks] = useState<Set<string>>(new Set());
  const [isScanning, setIsScanning] = useState(false);
  const [simulatedActiveApp, setSimulatedActiveApp] = useState<AppConfig | null>(null);
  const [notificationSettings, setNotificationSettings] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('notification_settings');
      return saved ? JSON.parse(saved) : { seventyFive: true, oneHundred: true };
    }
    return { seventyFive: true, oneHundred: true };
  });
  const [activeMode, setActiveMode] = useState<ActivityBlock | null>(null);

  // Persist streak
  React.useEffect(() => {
    localStorage.setItem('user_streak', streak.toString());
  }, [streak]);

  // Persist notification settings
  React.useEffect(() => {
    localStorage.setItem('notification_settings', JSON.stringify(notificationSettings));
  }, [notificationSettings]);

  // Persist strict mode
  React.useEffect(() => {
    localStorage.setItem('is_strict_mode', isStrictMode.toString());
  }, [isStrictMode]);

  const sendSystemNotification = (title: string, body: string) => {
    if (!("Notification" in window)) return;
    
    if (Notification.permission === "granted") {
      new Notification(title, { body, icon: '/logo.png' });
    } else if (Notification.permission !== "denied") {
      Notification.requestPermission().then(permission => {
        if (permission === "granted") {
          new Notification(title, { body, icon: '/logo.png' });
        }
      });
    }
  };

  const handleUpdateNotificationSettings = (settings: { seventyFive: boolean; oneHundred: boolean }) => {
    setNotificationSettings(settings);
    if ((settings.seventyFive || settings.oneHundred) && "Notification" in window) {
      if (Notification.permission === "default") {
        Notification.requestPermission();
      }
    }
  };

  // Schedule Notifications: Check every minute if a new task has started
  useInterval(() => {
    const now = new Date();
    const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    
    const currentTask = MOCK_TIMELINE.find(item => item.startTime === currentTime);
    
    if (currentTask && !notifiedTasks.has(`${currentTask.id}-${currentTime}`)) {
      setActiveNotification({
        id: Math.random().toString(),
        message: `It's time to ${currentTask.title.toLowerCase()}! 🎯`
      });
      setNotifiedTasks(prev => new Set(prev).add(`${currentTask.id}-${currentTime}`));
    }
  }, 30000); // Check every 30 seconds for precision

  // Auto-clear notification after 8 seconds
  React.useEffect(() => {
    if (activeNotification) {
      const timer = setTimeout(() => {
        setActiveNotification(null);
      }, 8000);
      return () => clearTimeout(timer);
    }
  }, [activeNotification]);

  // Simulated real-time usage incrementer
  React.useEffect(() => {
    if (!isActivated) return;

    const interval = setInterval(() => {
      setApps(currentApps => {
        return currentApps.map(app => {
          // If app is blocked and active, simulate usage
          if (app.isBlocked) {
            const nextUsedTime = app.usedTime + 1;
            const limit = app.timeLimit || 30;
            const threshold = app.warningThreshold || 5;
            
            // Check for customizable warning
            if (nextUsedTime === limit - threshold) {
              const msg = `${threshold} minutes remaining for ${app.name}. Protocol lock imminent.`;
              setActiveNotification({
                id: Math.random().toString(),
                app,
                message: msg
              });
              if (notificationSettings.oneHundred) {
                sendSystemNotification("Limit Warning", msg);
              }
            }

            // check for 75% notice
            const seventyFivePercent = Math.floor(limit * 0.75);
            if (nextUsedTime === seventyFivePercent && notificationSettings.seventyFive) {
              const msg = `Caution: You've used 75% of your daily limit for ${app.name}.`;
              setActiveNotification({
                id: Math.random().toString(),
                app,
                message: msg
              });
              sendSystemNotification("Usage Alert", msg);
            }

            // Check for 100% limit reached
            if (nextUsedTime >= limit && notificationSettings.oneHundred && app.usedTime < limit) {
              const msg = `Limit Reached: ${app.name} is now locked for the day.`;
              sendSystemNotification("ZENLOCK Protocol", msg);
            }
            
            // Auto-trigger block overlay if limit hit (simulated background intercept)
            if (nextUsedTime >= limit) {
               setLimitReachedApp(app);
            }

            return { ...app, usedTime: nextUsedTime };
          }
          return app;
        });
      });
    }, 60000); // Check/Increment every minute

    return () => clearInterval(interval);
  }, [isActivated, currentScreen]);

  const handleTemplateSelect = (template: LifestyleTemplate, config?: any) => {
    setLifestyle(template);
    setTimeline(template.defaultActivities);
    if (config?.distractingApps) {
      setApps(apps.map(app => ({
        ...app,
        isBlocked: config.distractingApps.includes(app.id)
      })));
    }
    setIsActivated(true);
    setPermissions({ usage: true, accessibility: true, overlay: true });
    localStorage.setItem('onboarding_completed', 'true');
    setCurrentScreen('dashboard');
  };

  const handleToggleActivation = () => {
    if (!permissions.usage || !permissions.accessibility || !permissions.overlay) {
      setShowPermissions(true);
    } else {
      setIsActivated(!isActivated);
    }
  };

  const handlePermissionComplete = () => {
    setPermissions({ usage: true, accessibility: true, overlay: true });
    setShowPermissions(false);
    setIsActivated(true);
  };

  const toggleAppBlock = (id: string) => {
    setApps(apps.map(a => a.id === id ? { ...a, isBlocked: !a.isBlocked } : a));
  };

  const updateAppLimit = (id: string, limit: number) => {
    setApps(apps.map(a => a.id === id ? { ...a, timeLimit: limit } : a));
  };

  const updateAppWarningThreshold = (id: string, threshold: number) => {
    setApps(apps.map(a => a.id === id ? { ...a, warningThreshold: threshold } : a));
  };

  const addCustomApp = (newApp: Omit<AppConfig, 'id' | 'usedTime'>) => {
    const app: AppConfig = {
      ...newApp,
      id: Math.random().toString(36).substr(2, 9),
      usedTime: 0,
    };
    setApps([app, ...apps]);
  };

  // Simulate an app "launching" and getting blocked
  const simulateLaunchApp = (appName: string) => {
    if (!isActivated) {
      setActiveNotification({
        id: Math.random().toString(),
        message: `OS Core is not active. Protocol bypassed for ${appName}.`
      });
      return;
    }

    const app = apps.find(a => a.name === appName);
    if (!app) return;

    // Essential bypass (Call, Message, WhatsApp)
    const isEssential = ['Phone', 'Messages', 'WhatsApp'].includes(app.name) || app.category === 'Essential';
    if (isEssential) {
      setSimulatedActiveApp(app);
      setActiveNotification({
        id: Math.random().toString(),
        message: `Launching ${appName}... (Essential app bypass active)`
      });
      return;
    }

    const limit = app.timeLimit || 30;
    const isOverLimit = app.usedTime >= limit;

    // Schedule Check: Block "Distractors" during Focus/Deep Work blocks
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const currentBlock = timeline.find(block => {
      const [hours, minutes] = block.time.split(':').map(Number);
      const startMinutes = hours * 60 + (minutes || 0);
      const endMinutes = startMinutes + 60; // Assuming 1hr blocks for simulation
      return currentMinutes >= startMinutes && currentMinutes < endMinutes;
    });

    const isDistraction = app.category === 'Social' || app.category === 'Entertainment' || ['Instagram', 'YouTube', 'TikTok', 'Twitter', 'WhatsApp'].includes(app.name);
    const isFocusBlock = currentBlock?.category === 'Focus' || currentBlock?.category === 'Deep Work';
    const isBlockedBySchedule = isFocusBlock && isDistraction;
    
    if (isOverLimit || (isBlockedBySchedule && isStrictMode)) {
      setLimitReachedApp({
        ...app,
        name: isBlockedBySchedule ? `${app.name} (Force Blocked)` : app.name
      });
    } else if (app.isBlocked) {
      // Normal Block (with bypass option)
      setShowBlocked(true);
    } else {
      // Success - simulate app being open with floating timer
      setSimulatedActiveApp(app);
      setActiveNotification({
        id: Math.random().toString(),
        message: `Active session: ${appName}. Awareness timer active.`
      });
    }
  };

  const handleExtendLimit = () => {
    if (!limitReachedApp) return;
    setApps(apps.map(a => a.id === limitReachedApp.id ? { ...a, timeLimit: (a.timeLimit || 30) + 10 } : a));
    setLimitReachedApp(null);
  };

  const handleBack = () => {
    if (currentScreen === 'dashboard') {
      // Do nothing or maybe show a toast? For now, just don't go back to onboarding.
    } else {
      setCurrentScreen('dashboard');
    }
  };

  const handleScanApps = async () => {
    setIsScanning(true);
    // Simulate a deep system scan
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const moreApps: AppConfig[] = [
      // Essential Apps (Exempt from blocking by request)
      { id: 'phone', name: 'Phone', category: 'Essential', icon: '📞', isBlocked: false, usedTime: 0 },
      { id: 'messages', name: 'Messages', category: 'Essential', icon: '💬', isBlocked: false, usedTime: 0 },
      { id: 'whatsapp', name: 'WhatsApp', category: 'Social', icon: '🟢', isBlocked: false, usedTime: 0 },

      { id: 'insta', name: 'Instagram', category: 'Social', icon: '📸', isBlocked: false, usedTime: 0 },
      { id: 'tiktok', name: 'TikTok', category: 'Entertainment', icon: '🎵', isBlocked: false, usedTime: 0 },
      { id: 'yt', name: 'YouTube', category: 'Entertainment', icon: '📺', isBlocked: false, usedTime: 0 },
      { id: 'twitter', name: 'X / Twitter', category: 'Social', icon: '🐦', isBlocked: false, usedTime: 0 },
      { id: 'fb', name: 'Facebook', category: 'Social', icon: '👥', isBlocked: false, usedTime: 0 },
      { id: 'snap', name: 'Snapchat', category: 'Social', icon: '👻', isBlocked: false, usedTime: 0 },
      { id: 'netflix', name: 'Netflix', category: 'Entertainment', icon: '🍿', isBlocked: false, usedTime: 0 },
      { id: 'spotify', name: 'Spotify', category: 'Entertainment', icon: '🎧', isBlocked: false, usedTime: 0 },
      { id: 'reddit', name: 'Reddit', category: 'Social', icon: '🤖', isBlocked: false, usedTime: 0 },
      { id: 'discord', name: 'Discord', category: 'Social', icon: '👾', isBlocked: false, usedTime: 0 },
      { id: 'linkedin', name: 'LinkedIn', category: 'Productivity', icon: '💼', isBlocked: false, usedTime: 0 },
      { id: 'slack', name: 'Slack', category: 'Productivity', icon: '💬', isBlocked: false, usedTime: 0 },
      { id: 'tinder', name: 'Tinder', category: 'Social', icon: '🔥', isBlocked: false, usedTime: 0 },
      { id: 'bumble', name: 'Bumble', category: 'Social', icon: '🐝', isBlocked: false, usedTime: 0 },
      { id: 'roblox', name: 'Roblox', category: 'Games', icon: '🎮', isBlocked: false, usedTime: 0 },
      { id: 'amongus', name: 'Among Us', category: 'Games', icon: '🚀', isBlocked: false, usedTime: 0 },
      { id: 'genshin', name: 'Genshin Impact', category: 'Games', icon: '✨', isBlocked: false, usedTime: 0 },
      { id: 'teams', name: 'MS Teams', category: 'Productivity', icon: '👥', isBlocked: false, usedTime: 0 },
      { id: 'zoom', name: 'Zoom', category: 'Productivity', icon: '📹', isBlocked: false, usedTime: 0 },
    ];

    setApps(moreApps);
    setIsScanning(false);
    setActiveNotification({
      id: Math.random().toString(),
      message: `Deep scan complete. ${moreApps.length} applications identified in system registry.`
    });
  };

  const handleSaveTheme = (newTheme: AppTheme) => {
    if (newTheme.isCustom) {
      const updatedCustom = [...customThemes, newTheme];
      setCustomThemes(updatedCustom);
      localStorage.setItem('custom_themes', JSON.stringify(updatedCustom));
    }
    setTheme(newTheme);
  };

  const handleSelectActivity = (block: ActivityBlock) => {
    setActiveMode(block);
    setStreak(prev => prev + 1);
    setActiveNotification({
      id: Math.random().toString(),
      message: `Activity Started: ${block.title}. Reminder set. Streak increased!`
    });
  };

  const handleSwitchTemplate = (template: LifestyleTemplate) => {
    setTimeline(template.defaultActivities);
    setActiveNotification({
      id: Math.random().toString(),
      message: `Schedule Changed: ${template.name}. Synchronization complete.`
    });
  };

  const handleDeleteTheme = (themeId: string) => {
    const updatedCustom = customThemes.filter(t => t.id !== themeId);
    setCustomThemes(updatedCustom);
    localStorage.setItem('custom_themes', JSON.stringify(updatedCustom));
    if (theme.id === themeId) {
      setTheme(PRESET_THEMES[0]);
    }
  };

  const handleSignIn = async () => {
    try {
      const user = await signInWithGoogle();
      if (user) {
        setActiveNotification({
          id: Math.random().toString(),
          message: `Welcome back, ${user.displayName || 'User'}! Your settings are now synced.`
        });
      }
    } catch (error: any) {
      setActiveNotification({
        id: Math.random().toString(),
        message: "Unable to sign in. Please check your browser's popup settings and try again."
      });
    }
  };

  const renderScreen = () => {
    if (currentScreen === 'onboarding') {
      return (
        <Onboarding 
          onSelect={handleTemplateSelect} 
          onBack={lifestyle ? () => setCurrentScreen('dashboard') : undefined} 
        />
      );
    }

    switch (currentScreen) {
      case 'dashboard':
        return (
          <Home 
            onStartFocus={() => setShowFocusMode(true)} 
            onSimulateDistraction={simulateLaunchApp} 
            isActivated={isActivated}
            onToggleActivation={handleToggleActivation}
            onBack={handleBack}
            onNavigate={setCurrentScreen}
            apps={apps}
            activeMode={activeMode}
          />
        );
      case 'timeline':
        return <Timeline 
          onBack={handleBack} 
          timeline={timeline} 
          onSelectActivity={handleSelectActivity} 
          onSwitchTemplate={handleSwitchTemplate}
        />;
      case 'stats':
        return <Stats onBack={handleBack} apps={apps} isActivated={isActivated} />;
      case 'settings':
        return <Settings 
          apps={apps} 
          onToggleApp={toggleAppBlock} 
          onAddApp={addCustomApp}
          onBack={handleBack}
          onNavigate={setCurrentScreen}
          permissions={permissions}
          onUpdatePermission={(id, status) => setPermissions(prev => ({ ...prev, [id]: status }))}
          activeTheme={theme}
          customThemes={customThemes}
          onSelectTheme={setTheme}
          onSaveTheme={handleSaveTheme}
          onDeleteTheme={handleDeleteTheme}
          user={user}
          onSignIn={handleSignIn}
          onSignOut={() => signOut(auth)}
        />;
      case 'app-control':
        return (
          <AppControl 
            apps={apps}
            onToggleApp={toggleAppBlock}
            onUpdateLimit={updateAppLimit}
            onUpdateWarningThreshold={updateAppWarningThreshold}
            onBack={handleBack}
            permissions={permissions}
            onUpdatePermission={(id, status) => setPermissions(prev => ({ ...prev, [id]: status }))}
            onScanApps={handleScanApps}
            isScanning={isScanning}
            isStrictMode={isStrictMode}
            onToggleStrictMode={() => setIsStrictMode(!isStrictMode)}
            notificationSettings={notificationSettings}
            onUpdateNotificationSettings={handleUpdateNotificationSettings}
          />
        );
      default:
        return (
          <Home 
            onStartFocus={() => setShowFocusMode(true)} 
            onSimulateDistraction={simulateLaunchApp} 
            isActivated={isActivated}
            onToggleActivation={handleToggleActivation}
            onBack={handleBack}
            onNavigate={setCurrentScreen}
            apps={apps}
            activeMode={activeMode}
          />
        );
    }
  };

  const handleExitFocus = () => {
    setShowBlocked(true);
  };

  const handleFinalExit = () => {
    setShowBlocked(false);
    setShowFocusMode(false);
  };

  return (
    <div className="min-h-screen relative font-sans bg-bg overflow-hidden transition-colors duration-700">
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div 
          className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full blur-[120px]" 
          style={{ backgroundColor: theme.primary }}
        />
        <div 
          className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] rounded-full blur-[150px]" 
          style={{ backgroundColor: theme.secondary }}
        />
      </div>

      {currentScreen !== 'onboarding' && (
        <header className="relative z-20 px-6 pt-8 pb-4 max-w-lg mx-auto">
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-[#0D0D0D] border border-white/5 flex items-center justify-center shadow-lg overflow-hidden">
                <img src="/logo.png" alt="ZenLock" className="w-full h-full object-cover" />
              </div>
              <button 
                onClick={() => setCurrentScreen('dashboard')}
                className="text-2xl font-bold tracking-tight text-white hover:opacity-80 transition-opacity"
              >
                ZenLock
              </button>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Streak</span>
              <span className="text-sm font-bold text-orange-400">{streak} Days 🔥</span>
            </div>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 0.6, y: 0 }}
            className="text-primary text-[9px] font-bold uppercase tracking-[0.4em] ml-12"
          >
            Control your own time and mind
          </motion.p>
        </header>
      )}

      <main className="relative z-10 px-6 max-w-lg mx-auto pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {currentScreen !== 'onboarding' && (
        <Navigation 
          currentScreen={currentScreen} 
          onNavigate={(s) => {
             setCurrentScreen(s);
          }} 
        />
      )}

      <AnimatePresence>
        {showPermissions && (
          <PermissionProtocol onComplete={handlePermissionComplete} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showFocusMode && (
          <FocusMode onExit={handleExitFocus} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBlocked && (
          <BlockedScreen 
            onGoBack={() => setShowBlocked(false)} 
            onEmergencyUnlock={handleFinalExit}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {limitReachedApp && (
          <AppLimitOverlay 
            app={limitReachedApp}
            onGoBack={() => setLimitReachedApp(null)}
            onExtend={handleExtendLimit}
            isStrictMode={isStrictMode}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeNotification && (
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            className="fixed top-6 left-6 right-6 z-[300] max-w-sm mx-auto"
          >
            <div className="glass-card p-4 bg-orange-500/10 border-orange-500/20 flex items-start gap-4 shadow-2xl">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
                <Bell size={20} className={activeNotification.app ? 'animate-pulse' : ''} />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-white">{activeNotification.app ? 'System Alert' : 'Protocol Authorized'}</h4>
                <p className="text-xs text-white/60 mt-1">{activeNotification.message}</p>
              </div>
              <button 
                onClick={() => setActiveNotification(null)}
                className="text-white/20 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {simulatedActiveApp && (
          <FloatingTimer
            appName={simulatedActiveApp.name}
            appIcon={simulatedActiveApp.icon}
            timeRemaining={`${Math.max(0, (simulatedActiveApp.timeLimit || 30) - simulatedActiveApp.usedTime)}:00`}
            onClose={() => setSimulatedActiveApp(null)}
            isStrictMode={isStrictMode}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLockScreen && (
          <div onClick={() => setShowLockScreen(false)}>
            <LockScreen />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
