import React from 'react';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ArrowLeft } from 'lucide-react';
import { INITIAL_STATS } from '../constants';
import { AppConfig } from '../types';

const weeklyData = [
  { day: 'Mon', focus: 120, wasted: 40 },
  { day: 'Tue', focus: 150, wasted: 30 },
  { day: 'Wed', focus: 90, wasted: 80 },
  { day: 'Thu', focus: 200, wasted: 20 },
  { day: 'Fri', focus: 180, wasted: 45 },
  { day: 'Sat', focus: 60, wasted: 120 },
  { day: 'Sun', focus: 45, wasted: 150 },
];

interface CategoryUsageProps {
  label: string;
  time: string;
  fill: string;
  color: string;
}

function CategoryUsage({ label, time, fill, color }: CategoryUsageProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs text-white/60 font-medium">{label}</span>
        <span className="text-[10px] font-bold text-white/30 uppercase">{time}</span>
      </div>
      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: fill }} />
      </div>
    </div>
  );
}

interface StatsProps {
  onBack: () => void;
  apps: AppConfig[];
  isActivated: boolean;
}

function LiveIntensity({ active }: { active: boolean }) {
  const [data, setData] = React.useState<{ time: number, value: number }[]>([]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newValue = active ? Math.random() * 40 + 60 : Math.random() * 20 + 5;
        const newData = [...prev, { time: Date.now(), value: newValue }];
        if (newData.length > 20) return newData.slice(1);
        return newData;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [active]);

  return (
    <div className="h-32 w-full mt-4 flex items-end gap-1 px-4">
      {data.map((point, i) => (
        <motion.div
           key={point.time}
           initial={{ height: 0 }}
           animate={{ height: `${point.value}%` }}
           className={`flex-1 rounded-t-sm transition-colors duration-500 ${active ? 'bg-primary' : 'bg-white/10'}`}
           style={{ opacity: (i + 1) / 20 }}
        />
      ))}
    </div>
  );
}

export function Stats({ onBack, apps, isActivated }: StatsProps) {
  const totalUsedTime = apps.reduce((acc, curr) => acc + curr.usedTime, 0);
  const categories = Array.from(new Set(apps.map(a => a.category)));
  
  const categoryStats = categories.map(cat => {
    const time = apps.filter(a => a.category === cat).reduce((acc, curr) => acc + curr.usedTime, 0);
    return { label: cat, time: `${time}m`, fill: `${Math.min((time / 120) * 100, 100)}%`, color: cat === 'Social' ? 'bg-purple-500' : 'bg-blue-500' };
  }).slice(0, 3);

  // Mock zeroed weekly data if no usage
  const dynamicWeeklyData = [
    { day: 'Mon', focus: 0, wasted: 0 },
    { day: 'Tue', focus: 0, wasted: 0 },
    { day: 'Wed', focus: 0, wasted: 0 },
    { day: 'Thu', focus: 0, wasted: 0 },
    { day: 'Fri', focus: 0, wasted: 0 },
    { day: 'Sat', focus: 0, wasted: 0 },
    { day: 'Sun', focus: totalUsedTime * 0.7, wasted: totalUsedTime * 0.3 },
  ];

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
          <h1 className="text-3xl font-display font-bold text-gradient">Daily Stats</h1>
          <p className="text-white/40 text-xs uppercase tracking-widest font-bold mt-1">Activity History</p>
        </div>
      </div>

      <div className="glass-card mb-8 p-0 overflow-hidden bg-white/[0.01] border-white/5">
        <div className="p-6 pb-0">
          <div className="flex justify-between items-center">
            <h2 className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Focus Level</h2>
            <div className={`px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest ${isActivated ? 'bg-primary/20 text-primary animate-pulse' : 'bg-white/5 text-white/20'}`}>
              {isActivated ? 'Recording Live' : 'Paused'}
            </div>
          </div>
        </div>
        <LiveIntensity active={isActivated} />
        <div className="p-6 pt-4 border-t border-white/5 flex justify-between items-center">
           <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Efficiency: 8.4/10</p>
           <p className="text-[10px] text-white/20 font-bold uppercase tracking-widest">Accuracy: {isActivated ? '98.4%' : '0.0%'}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="glass-card p-6 bg-white/[0.02]">
          <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-2">Focus Score</p>
          <p className="text-3xl font-display font-bold text-purple-400">{totalUsedTime > 0 ? '62%' : '0%'}</p>
          <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className={`h-full bg-gradient-to-r from-purple-600 to-blue-500 rounded-full ${totalUsedTime > 0 ? 'w-[62%]' : 'w-0'}`} />
          </div>
        </div>
        <div className="glass-card p-6 bg-white/[0.02]">
          <p className="text-white/30 text-[10px] uppercase tracking-widest font-bold mb-2">Time Wasted Today</p>
          <p className="text-3xl font-display font-bold text-red-500">{totalUsedTime}m</p>
          <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
            <div className={`h-full bg-red-500/40 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.3)]`} style={{ width: `${Math.min(totalUsedTime, 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="glass-card p-6 mb-8 flex flex-col gap-6 bg-white/[0.02]">
        <h2 className="text-white/40 text-[10px] uppercase tracking-widest font-bold">App Category Usage</h2>
        <div className="space-y-4">
          {categoryStats.length > 0 ? (
            categoryStats.map(stat => (
              <div key={stat.label}>
                <CategoryUsage label={stat.label} time={stat.time} fill={stat.fill} color={stat.color} />
              </div>
            ))
          ) : (
            <p className="text-[10px] text-white/10 uppercase tracking-widest text-center py-4">No usage found</p>
          )}
        </div>
      </div>

      <div className="glass-card p-6 flex-1 min-h-[350px] bg-white/[0.02]">
        <h2 className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-8">Focus vs Distraction</h2>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dynamicWeeklyData} stackOffset="sign">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 10, fontWeight: 700 }}
                dy={10}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                contentStyle={{ 
                  backgroundColor: '#0D0D0D', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  borderRadius: '16px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                }}
              />
              <Bar dataKey="focus" stackId="a" fill="var(--theme-primary)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="wasted" stackId="a" fill="#EF4444" radius={[0, 0, 4, 4]} opacity={0.3} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
