import { useEffect, useState } from 'react';

interface SoundWaveProps {
  bars?: number;
  animated?: boolean;
  color?: 'purple' | 'cyan' | 'orange';
  size?: 'sm' | 'md' | 'lg';
}

const colorClasses = {
  purple: 'bg-gaming-purple',
  cyan: 'bg-gaming-cyan', 
  orange: 'bg-gaming-orange',
};

const sizeClasses = {
  sm: { width: 'w-1', maxHeight: 'h-6', gap: 'gap-1' },
  md: { width: 'w-1.5', maxHeight: 'h-8', gap: 'gap-1.5' },
  lg: { width: 'w-2', maxHeight: 'h-12', gap: 'gap-2' },
};

export default function SoundWave({ 
  bars = 8, 
  animated = true, 
  color = 'purple',
  size = 'md' 
}: SoundWaveProps) {
  const [barHeights, setBarHeights] = useState<number[]>([]);

  useEffect(() => {
    // Initialize random heights
    const initialHeights = Array.from({ length: bars }, () => Math.random() * 100 + 20);
    setBarHeights(initialHeights);

    if (!animated) return;

    // Animate bars with staggered timing
    const animateInterval = setInterval(() => {
      setBarHeights(prev => 
        prev.map((_, index) => {
          const baseHeight = 20 + Math.random() * 80;
          const time = Date.now() / 1000;
          const phase = (index * Math.PI) / bars;
          const wave = Math.sin(time * 2 + phase) * 30;
          return Math.max(10, baseHeight + wave);
        })
      );
    }, 150);

    return () => clearInterval(animateInterval);
  }, [bars, animated]);

  const sizeConfig = sizeClasses[size];

  return (
    <div 
      className={`flex items-end ${sizeConfig.gap} justify-center`}
      data-testid="sound-wave"
    >
      {barHeights.map((height, index) => (
        <div
          key={index}
          className={`
            ${sizeConfig.width} ${colorClasses[color]} rounded-full
            transition-all duration-150 ease-out relative overflow-hidden
          `}
          style={{ 
            height: `${Math.min(height, 100)}%`,
            maxHeight: sizeConfig.maxHeight.replace('h-', '') === '6' ? '1.5rem' : 
                       sizeConfig.maxHeight.replace('h-', '') === '8' ? '2rem' : '3rem',
            animationDelay: `${index * 0.1}s`,
          }}
          data-testid={`sound-bar-${index}`}
        >
          {/* Glow effect */}
          <div 
            className={`
              absolute inset-0 ${colorClasses[color]} opacity-50 blur-sm
              ${animated ? 'animate-pulse' : ''}
            `}
          />
          
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/30 to-transparent" />
        </div>
      ))}
    </div>
  );
}