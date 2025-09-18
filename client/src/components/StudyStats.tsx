import { useState } from 'react';
import { Clock, Calendar, Flame, Target } from 'lucide-react';
import SoundWave from './SoundWave';

interface StudyStatsProps {
  totalTime?: string;
  averagePerDay?: string;
  bestDay?: string;
  currentStreak?: number;
}

// TODO: remove mock functionality
const defaultStats: StudyStatsProps = {
  totalTime: "0h 0m",
  averagePerDay: "0m", 
  bestDay: "0m",
  currentStreak: 0,
};

export default function StudyStats({ 
  totalTime = defaultStats.totalTime,
  averagePerDay = defaultStats.averagePerDay,
  bestDay = defaultStats.bestDay,
  currentStreak = defaultStats.currentStreak 
}: StudyStatsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'7' | '30' | '90'>('7');
  const [isHovered, setIsHovered] = useState(false);

  const periods = [
    { key: '7' as const, label: '7 Days' },
    { key: '30' as const, label: '30 Days' },
    { key: '90' as const, label: '3 Months' },
  ];

  const stats = [
    {
      icon: Clock,
      label: 'Total Time in period',
      value: totalTime,
      color: 'purple',
      description: 'Time spent studying'
    },
    {
      icon: Calendar, 
      label: 'Average Per Day',
      value: averagePerDay,
      color: 'cyan',
      description: 'Daily average study time'
    },
    {
      icon: Target,
      label: 'Best Day on',
      value: bestDay,
      color: 'orange', 
      description: 'Longest study session'
    },
    {
      icon: Flame,
      label: 'Current Streak',
      value: `${currentStreak} days`,
      color: 'red',
      description: 'Consecutive study days'
    },
  ];

  return (
    <div 
      className="space-y-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid="study-stats"
    >
      {/* Header with time period selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold text-foreground">Time Spent Studying</h2>
          {isHovered && (
            <SoundWave bars={4} size="sm" color="purple" animated />
          )}
        </div>
        
        <div className="flex bg-secondary/30 rounded-lg p-1 backdrop-blur-sm">
          {periods.map((period) => (
            <button
              key={period.key}
              onClick={() => {
                setSelectedPeriod(period.key);
                console.log(`Period selected: ${period.label}`);
              }}
              className={`
                px-4 py-2 rounded-md text-sm font-medium transition-all duration-300
                ${selectedPeriod === period.key
                  ? 'bg-gaming-purple text-white shadow-lg shadow-gaming-purple/30' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-gaming-purple/10'
                }
              `}
              data-testid={`period-${period.key}`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            purple: 'from-gaming-purple to-gaming-purple-light',
            cyan: 'from-gaming-cyan to-gaming-purple',
            orange: 'from-gaming-orange to-gaming-red', 
            red: 'from-gaming-red to-gaming-orange',
          };

          return (
            <div
              key={stat.label}
              className={`
                glass-panel rounded-2xl p-6 border border-gaming-purple/20
                hover:border-gaming-purple/40 transition-all duration-500
                relative overflow-hidden group
              `}
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {/* Animated background sweep */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-gaming-purple/5 to-transparent transform translate-x-[-100%] group-hover:translate-x-full transition-transform duration-1000" />
              
              <div className="relative z-10 text-center space-y-4">
                {/* Icon */}
                <div className={`
                  w-12 h-12 mx-auto rounded-xl bg-gradient-to-br ${colorClasses[stat.color as keyof typeof colorClasses]}
                  flex items-center justify-center text-white
                  group-hover:scale-110 group-hover:rotate-6 transition-all duration-300
                  shadow-lg
                `}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Value */}
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-foreground group-hover:text-gaming-purple transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </div>
                </div>

                {/* Progress indicator */}
                <div className="h-1 bg-gaming-purple/20 rounded-full overflow-hidden">
                  <div 
                    className={`
                      h-full bg-gradient-to-r ${colorClasses[stat.color as keyof typeof colorClasses]}
                      rounded-full transition-all duration-1000 ease-out
                      ${isHovered ? 'w-full' : 'w-0'}
                    `}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}