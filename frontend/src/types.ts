export type ActivityStatus = 'productive' | 'neutral' | 'distraction';

export interface ActivityBlock {
  id: string;
  title: string;
  startTime: string; // HH:mm
  endTime: string;
  status: ActivityStatus;
  blockedAppIds: string[];
  description?: string;
}

export interface UserStats {
  focusTimeToday: number; // minutes
  screenTimeToday: number; // minutes
  timeWastedToday: number; // minutes
  streak: number;
  tasksCompleted: number;
  productivityScore: number;
}

export interface AppConfig {
  id: string;
  name: string;
  category: string;
  icon: string;
  isBlocked: boolean;
  timeLimit?: number; // in minutes
  usedTime: number; // in minutes
  warningThreshold?: number; // minutes before limit to warn
}

export interface LifestyleTemplate {
  id: string;
  name: string;
  icon: string;
  description: string;
  defaultActivities: ActivityBlock[];
}

export type Screen = 'onboarding' | 'dashboard' | 'timeline' | 'stats' | 'settings' | 'focus' | 'lockscreen' | 'app-control' | 'theme-customizer';

export interface AppTheme {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  accent: string;
  isCustom?: boolean;
}
