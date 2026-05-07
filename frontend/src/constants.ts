import { ActivityBlock, ActivityStatus, AppConfig, AppTheme, LifestyleTemplate } from './types';

export const PRESET_THEMES: AppTheme[] = [
  {
    id: 'cyber-purple',
    name: 'Cyber Purple',
    primary: '#9333ea', // purple-600
    secondary: '#3b82f6', // blue-500
    background: '#0D0D0D',
    accent: '#f97316' // orange-500
  },
  {
    id: 'midnight-emerald',
    name: 'Midnight Emerald',
    primary: '#10b981', // emerald-500
    secondary: '#064e3b', // emerald-950
    background: '#020617', // slate-950
    accent: '#fbbf24' // amber-400
  },
  {
    id: 'sunset-vibes',
    name: 'Sunset Vibes',
    primary: '#f43f5e', // rose-500
    secondary: '#f97316', // orange-500
    background: '#0f172a', // slate-900
    accent: '#fde047' // yellow-300
  },
  {
    id: 'monochrome',
    name: 'Stealth Noir',
    primary: '#334155', // slate-700
    secondary: '#1e293b', // slate-800
    background: '#09090b', // zinc-950
    accent: '#ffffff'
  }
];

export const INITIAL_STATS = {
  focusTimeToday: 0,
  screenTimeToday: 0,
  timeWastedToday: 0,
  streak: 0,
  tasksCompleted: 0,
  productivityScore: 0,
};

export const MOCK_APPS: AppConfig[] = [];

export const LIFESTYLE_TEMPLATES: LifestyleTemplate[] = [
  {
    id: 'work-deep-flow',
    name: 'Standard Work Day',
    icon: '💻',
    description: 'A classic schedule for focused professional work.',
    defaultActivities: [
      { id: '1', title: 'Preparation', startTime: '08:00', endTime: '08:30', status: 'neutral', blockedAppIds: [] },
      { id: '2', title: 'Deep Work', startTime: '08:30', endTime: '11:30', status: 'productive', blockedAppIds: ['insta', 'tiktok', 'twitter'] },
      { id: '3', title: 'Lunch Break', startTime: '11:30', endTime: '12:30', status: 'neutral', blockedAppIds: [] },
      { id: '4', title: 'Meetings', startTime: '12:30', endTime: '14:30', status: 'productive', blockedAppIds: [] },
      { id: '5', title: 'Final Tasks', startTime: '14:30', endTime: '17:30', status: 'productive', blockedAppIds: ['insta', 'fb'] },
    ]
  },
  {
    id: 'student-academic',
    name: 'Student Schedule',
    icon: '📚',
    description: 'Perfect for lectures, homework, and study sessions.',
    defaultActivities: [
      { id: 's1', title: 'Reading Time', startTime: '09:00', endTime: '10:00', status: 'productive', blockedAppIds: ['youtube'] },
      { id: 's2', title: 'Study Time', startTime: '10:00', endTime: '13:00', status: 'productive', blockedAppIds: ['insta', 'snap'] },
      { id: 's3', title: 'Lunch & Rest', startTime: '13:00', endTime: '14:00', status: 'neutral', blockedAppIds: [] },
      { id: 's4', title: 'Homework', startTime: '14:00', endTime: '17:00', status: 'productive', blockedAppIds: [] },
      { id: 's5', title: 'Reading', startTime: '19:00', endTime: '21:00', status: 'productive', blockedAppIds: [] },
    ]
  },
  {
    id: 'creative-zen',
    name: 'Creative Schedule',
    icon: '🎨',
    description: 'A balanced routine for artists and creators.',
    defaultActivities: [
      { id: 'c1', title: 'Searching for Ideas', startTime: '09:00', endTime: '10:30', status: 'neutral', blockedAppIds: [] },
      { id: 'c2', title: 'Creative Work', startTime: '10:30', endTime: '14:00', status: 'productive', blockedAppIds: ['all'] },
      { id: 'c3', title: 'Break Time', startTime: '14:00', endTime: '15:30', status: 'neutral', blockedAppIds: [] },
      { id: 'c4', title: 'Editing Work', startTime: '15:30', endTime: '18:00', status: 'productive', blockedAppIds: [] },
    ]
  },
  {
    id: 'digital-detox',
    name: 'No Phone Day',
    icon: '📵',
    description: 'A strict schedule to reduce screen time significantly.',
    defaultActivities: [
      { id: 'd1', title: 'Morning Routine', startTime: '07:00', endTime: '10:00', status: 'productive', blockedAppIds: ['all'] },
      { id: 'd2', title: 'Essential Tasks', startTime: '10:00', endTime: '12:00', status: 'neutral', blockedAppIds: [] },
      { id: 'd3', title: 'Screen Free Time', startTime: '12:00', endTime: '18:00', status: 'productive', blockedAppIds: ['all'] },
      { id: 'd4', title: 'Reading & Sleep', startTime: '20:00', endTime: '22:00', status: 'neutral', blockedAppIds: ['all'] },
    ]
  },
  {
    id: 'minimal-focus',
    name: 'Simple Focus',
    icon: '⚡',
    description: 'A light schedule for general daily productivity.',
    defaultActivities: [
      { id: 'm1', title: 'Primary Tasks', startTime: '09:00', endTime: '12:00', status: 'productive', blockedAppIds: ['insta'] },
      { id: 'm2', title: 'Free Time', startTime: '12:00', endTime: '14:00', status: 'neutral', blockedAppIds: [] },
      { id: 'm3', title: 'Wrapping Up', startTime: '14:00', endTime: '16:00', status: 'productive', blockedAppIds: [] },
    ]
  }
];

export const MOCK_TIMELINE: ActivityBlock[] = LIFESTYLE_TEMPLATES[0].defaultActivities;

export const STATUS_COLORS: Record<ActivityStatus, string> = {
  productive: '#22c55e', // green-500
  neutral: '#3b82f6',    // blue-500
  distraction: '#ef4444', // red-500
};

export const QUOTES = [
  "Focus on being productive instead of busy.",
  "Your focus determines your reality.",
  "Success is the sum of small efforts, repeated day-in and day-out.",
  "Distraction is the thief of time.",
  "Deep work is the superpower of the 21st century.",
  "Start strong. Today matters.",
  "You're breaking your own promise.",
  "Focus is the art of saying no to a thousand things.",
];
