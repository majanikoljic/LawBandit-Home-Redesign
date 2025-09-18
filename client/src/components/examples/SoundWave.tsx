import { useState } from 'react';
import SoundWave from '../SoundWave';

export default function SoundWaveExample() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="h-screen w-full bg-background p-8">
      <h2 className="text-3xl font-bold text-foreground mb-8">Sound Wave Indicators</h2>
      <p className="text-muted-foreground mb-8">
        Animated sound visualizations with staggered CSS animations
      </p>
      
      {/* Different sizes and colors */}
      <div className="space-y-12">
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground">Small Purple Wave</h3>
          <div className="flex items-center gap-4">
            <SoundWave bars={6} size="sm" color="purple" animated={isPlaying} />
            <span className="text-sm text-muted-foreground">6 bars, small size</span>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground">Medium Cyan Wave</h3>
          <div className="flex items-center gap-4">
            <SoundWave bars={8} size="md" color="cyan" animated={isPlaying} />
            <span className="text-sm text-muted-foreground">8 bars, medium size</span>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground">Large Orange Wave</h3>
          <div className="flex items-center gap-4">
            <SoundWave bars={12} size="lg" color="orange" animated={isPlaying} />
            <span className="text-sm text-muted-foreground">12 bars, large size</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-12 space-x-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className={`
            px-6 py-3 rounded-lg font-semibold transition-all
            ${isPlaying 
              ? 'bg-gaming-red text-white hover:bg-gaming-red/80' 
              : 'bg-gaming-purple text-white hover:bg-gaming-purple-light'
            }
          `}
          data-testid="toggle-animation"
        >
          {isPlaying ? 'Stop Animation' : 'Start Animation'}
        </button>
      </div>
    </div>
  );
}