import { useState, useEffect } from 'react';
import { Trophy, Star, Zap, Crown } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

const achievements: Achievement[] = [
  { id: 'first-win', title: 'First Victory!', description: 'Won your first match', icon: Trophy, color: 'from-gaming-orange to-gaming-red' },
  { id: 'streak', title: 'Hot Streak', description: '5 wins in a row', icon: Zap, color: 'from-gaming-purple to-gaming-purple-light' },
  { id: 'legendary', title: 'Legendary Status', description: 'Reached max level', icon: Crown, color: 'from-gaming-cyan to-gaming-purple' },
  { id: 'collector', title: 'Collector', description: 'Unlocked 50 items', icon: Star, color: 'from-gaming-red to-gaming-orange' },
];

interface AchievementPopupProps {
  onShow?: (achievement: Achievement) => void;
}

export default function AchievementPopup({ onShow }: AchievementPopupProps) {
  const [currentAchievement, setCurrentAchievement] = useState<Achievement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const showRandomAchievement = () => {
    const randomAchievement = achievements[Math.floor(Math.random() * achievements.length)];
    setCurrentAchievement(randomAchievement);
    setIsVisible(true);
    onShow?.(randomAchievement);
    console.log(`Achievement unlocked: ${randomAchievement.title}`);

    // Auto hide after 4 seconds
    setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => setCurrentAchievement(null), 500);
    }, 4000);
  };

  useEffect(() => {
    // Auto-trigger achievement demo
    const timer = setTimeout(() => {
      showRandomAchievement();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!currentAchievement) return null;

  const Icon = currentAchievement.icon;

  return (
    <div 
      className={`
        fixed top-5 right-5 w-96 z-[1000] transition-all duration-500
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
      data-testid="achievement-popup"
    >
      <div className={`
        glass-panel rounded-2xl p-6 border-2 border-gaming-purple shadow-2xl shadow-gaming-purple/40
        ${isVisible ? 'animate-[achievementPop_0.6s_cubic-bezier(0.4,0,0.2,1)]' : ''}
      `}>
        <div className="flex items-center gap-4">
          <div className={`
            w-14 h-14 rounded-xl bg-gradient-to-br ${currentAchievement.color} 
            flex items-center justify-center text-white text-2xl
            animate-spin shadow-lg
          `}>
            <Icon />
          </div>
          
          <div className="flex-1">
            <h4 className="text-white font-bold text-lg mb-1" data-testid="achievement-title">
              {currentAchievement.title}
            </h4>
            <p className="text-muted-foreground text-sm" data-testid="achievement-description">
              {currentAchievement.description}
            </p>
          </div>
        </div>
        
        {/* Progress bar animation */}
        <div className="mt-4 h-1 bg-gaming-purple/20 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-gaming-purple to-gaming-purple-light rounded-full transition-all duration-4000 ease-out"
            style={{ width: isVisible ? '100%' : '0%' }}
          />
        </div>
      </div>
      
      {/* Trigger button for demo */}
      <button
        onClick={showRandomAchievement}
        className="mt-4 w-full bg-gaming-purple hover:bg-gaming-purple-light text-white py-2 px-4 rounded-lg transition-colors"
        data-testid="trigger-achievement"
      >
        Trigger Random Achievement
      </button>
    </div>
  );
}