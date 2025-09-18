import { useState, useEffect } from 'react';

interface ProgressBarProps {
  label: string;
  value: number;
  maxValue: number;
  color?: 'purple' | 'cyan' | 'orange' | 'red';
  animated?: boolean;
  showShine?: boolean;
}

const colorClasses = {
  purple: 'from-gaming-purple to-gaming-purple-light',
  cyan: 'from-gaming-cyan to-gaming-purple',
  orange: 'from-gaming-orange to-gaming-red',
  red: 'from-gaming-red to-gaming-orange',
};

export default function ProgressBar({ 
  label, 
  value, 
  maxValue, 
  color = 'purple', 
  animated = true,
  showShine = true 
}: ProgressBarProps) {
  const [animatedValue, setAnimatedValue] = useState(0);
  const percentage = Math.min((value / maxValue) * 100, 100);

  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        setAnimatedValue(percentage);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setAnimatedValue(percentage);
    }
  }, [percentage, animated]);

  return (
    <div className="space-y-2" data-testid={`progress-bar-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      {/* Label and Value */}
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-sm text-muted-foreground">
          {value} / {maxValue}
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="h-3 bg-secondary/30 rounded-full overflow-hidden relative">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse" />
        
        {/* Progress Fill */}
        <div 
          className={`
            h-full bg-gradient-to-r ${colorClasses[color]} rounded-full 
            transition-all duration-1000 ease-out relative overflow-hidden
            shadow-lg shadow-${color === 'purple' ? 'gaming-purple' : color === 'cyan' ? 'gaming-cyan' : color === 'orange' ? 'gaming-orange' : 'gaming-red'}/30
          `}
          style={{ width: `${animatedValue}%` }}
          data-testid="progress-fill"
        >
          {/* Shine effect */}
          {showShine && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12 animate-[shine_2s_ease-in-out_infinite]" />
          )}
          
          {/* Pulse overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-50 animate-pulse" />
        </div>

        {/* Percentage indicator */}
        {percentage > 20 && (
          <div 
            className="absolute top-0 h-full flex items-center text-xs font-bold text-white"
            style={{ left: `${Math.max(animatedValue - 15, 5)}%` }}
          >
            {Math.round(percentage)}%
          </div>
        )}
      </div>

      {/* Level indicators */}
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Beginner</span>
        <span>Expert</span>
        <span>Master</span>
      </div>
    </div>
  );
}