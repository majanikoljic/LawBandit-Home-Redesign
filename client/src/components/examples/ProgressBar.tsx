import { useState } from 'react';
import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  const [values, setValues] = useState({
    xp: 1847,
    skill: 2100,
    health: 850,
    energy: 300,
  });

  const incrementValue = (key: keyof typeof values) => {
    setValues(prev => ({
      ...prev,
      [key]: Math.min(prev[key] + 100, key === 'xp' ? 2500 : key === 'skill' ? 3000 : key === 'health' ? 1000 : 500)
    }));
  };

  return (
    <div className="h-screen w-full bg-background p-8">
      <h2 className="text-3xl font-bold text-foreground mb-8">XP Progress Bars</h2>
      
      <div className="max-w-lg space-y-6">
        <ProgressBar 
          label="Experience Points" 
          value={values.xp} 
          maxValue={2500} 
          color="purple"
        />
        
        <ProgressBar 
          label="Combat Skill" 
          value={values.skill} 
          maxValue={3000} 
          color="cyan"
        />
        
        <ProgressBar 
          label="Health" 
          value={values.health} 
          maxValue={1000} 
          color="red"
        />
        
        <ProgressBar 
          label="Energy" 
          value={values.energy} 
          maxValue={500} 
          color="orange"
        />
      </div>

      <div className="mt-8 space-x-4">
        <button 
          onClick={() => incrementValue('xp')}
          className="px-4 py-2 bg-gaming-purple text-white rounded-lg hover:bg-gaming-purple-light transition-colors"
          data-testid="increment-xp"
        >
          +100 XP
        </button>
        <button 
          onClick={() => incrementValue('skill')}
          className="px-4 py-2 bg-gaming-cyan text-white rounded-lg hover:bg-gaming-cyan/80 transition-colors"
          data-testid="increment-skill"
        >
          +100 Skill
        </button>
        <button 
          onClick={() => incrementValue('health')}
          className="px-4 py-2 bg-gaming-red text-white rounded-lg hover:bg-gaming-red/80 transition-colors"
          data-testid="increment-health"
        >
          +100 Health
        </button>
        <button 
          onClick={() => incrementValue('energy')}
          className="px-4 py-2 bg-gaming-orange text-white rounded-lg hover:bg-gaming-orange/80 transition-colors"
          data-testid="increment-energy"
        >
          +100 Energy
        </button>
      </div>
    </div>
  );
}