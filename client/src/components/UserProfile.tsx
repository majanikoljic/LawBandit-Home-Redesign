import { useState } from 'react';
import { User, Shield, Sword, Crown } from 'lucide-react';

interface UserStats {
  level: number;
  xp: number;
  maxXp: number;
  wins: number;
  rank: string;
  title: string;
}

// TODO: remove mock functionality
const mockUserStats: UserStats = {
  level: 42,
  xp: 1847,
  maxXp: 2500,
  wins: 156,
  rank: 'Diamond',
  title: 'Legendary Warrior'
};

export default function UserProfile() {
  const [userStats] = useState<UserStats>(mockUserStats);
  const [isHovered, setIsHovered] = useState(false);
  
  const xpPercentage = (userStats.xp / userStats.maxXp) * 100;

  return (
    <div 
      className="p-6 rounded-2xl glass-panel border border-gaming-purple/30 relative overflow-hidden hover:border-gaming-purple/60 transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-testid="user-profile"
    >
      {/* Animated background sweep */}
      <div className={`
        absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-gaming-purple/10 to-transparent
        transition-transform duration-1000 ${isHovered ? 'translate-x-full' : 'translate-x-[-100%]'}
      `} />
      
      {/* Profile Header */}
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="relative">
          <div className={`
            w-16 h-16 rounded-full bg-gradient-to-br from-gaming-purple via-gaming-purple-light to-gaming-cyan
            flex items-center justify-center text-white text-2xl transition-all duration-500
            ${isHovered ? 'scale-110 rotate-6 glow-effect' : ''}
          `}>
            <User />
          </div>
          
          {/* Rotating ring around avatar */}
          <div className={`
            absolute inset-0 rounded-full border-2 border-gaming-purple/50
            ${isHovered ? 'animate-spin' : ''}
          `} />
        </div>
        
        <div>
          <h3 className="text-2xl font-bold text-white mb-1" data-testid="user-title">
            {userStats.title}
          </h3>
          <div className="flex items-center gap-2">
            <Crown className="w-4 h-4 text-gaming-orange" />
            <span className="text-gaming-orange font-semibold" data-testid="user-rank">
              {userStats.rank}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 rounded-lg bg-gaming-purple/10 hover:bg-gaming-purple/20 transition-colors" data-testid="level-stat">
          <Shield className="w-6 h-6 text-gaming-purple mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">{userStats.level}</div>
          <div className="text-sm text-muted-foreground">Level</div>
        </div>
        
        <div className="text-center p-3 rounded-lg bg-gaming-cyan/10 hover:bg-gaming-cyan/20 transition-colors" data-testid="wins-stat">
          <Sword className="w-6 h-6 text-gaming-cyan mx-auto mb-2" />
          <div className="text-2xl font-bold text-white">{userStats.wins}</div>
          <div className="text-sm text-muted-foreground">Wins</div>
        </div>
      </div>

      {/* XP Progress Bar */}
      <div className="space-y-2" data-testid="xp-section">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Experience</span>
          <span className="text-white">{userStats.xp} / {userStats.maxXp}</span>
        </div>
        
        <div className="h-3 bg-gaming-purple/20 rounded-full overflow-hidden relative">
          {/* Animated shine effect */}
          <div className={`
            absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent
            transform -skew-x-12 transition-transform duration-1000
            ${isHovered ? 'translate-x-full' : 'translate-x-[-100%]'}
          `} />
          
          <div 
            className="h-full bg-gradient-to-r from-gaming-purple to-gaming-purple-light rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
            style={{ width: `${xpPercentage}%` }}
          >
            {/* Progress bar glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-gaming-purple to-gaming-purple-light opacity-50 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Level up button */}
      <button
        onClick={() => console.log('Level up clicked!')}
        className="w-full mt-4 py-3 bg-gradient-to-r from-gaming-purple to-gaming-purple-light text-white font-semibold rounded-lg hover:scale-105 transition-transform shadow-lg hover:shadow-gaming-purple/50"
        data-testid="level-up-button"
      >
        Continue Adventure
      </button>
    </div>
  );
}