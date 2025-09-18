import { useState } from 'react';
import { Home, Gamepad2, Trophy, Settings, Users, Activity } from 'lucide-react';

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  active?: boolean;
}

const navItems: NavItem[] = [
  { icon: Home, label: 'Dashboard', path: '/', active: true },
  { icon: Gamepad2, label: 'Games', path: '/games' },
  { icon: Trophy, label: 'Achievements', path: '/achievements' },
  { icon: Activity, label: 'Stats', path: '/stats' },
  { icon: Users, label: 'Friends', path: '/friends' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function GamingSidebar() {
  const [activeItem, setActiveItem] = useState('/');

  return (
    <div className="w-80 h-screen glass-panel border-r-2 gradient-border relative z-10" data-testid="gaming-sidebar">
      {/* Energy border effect */}
      <div className="energy-border absolute inset-0"></div>
      
      {/* Header */}
      <div className="p-8 border-b border-gaming-purple/20 relative overflow-hidden" data-testid="sidebar-header">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 animate-sweep bg-gradient-to-r from-transparent via-gaming-purple to-transparent"></div>
        
        <div className="flex items-center gap-4 relative z-2 hover:scale-105 hover:rotate-1 transition-all duration-400">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gaming-purple to-gaming-purple-light relative overflow-hidden glow-effect" data-testid="logo-icon">
            <div className="absolute inset-0 bg-gradient-to-br from-gaming-purple via-gaming-purple-light to-gaming-cyan bg-200 animate-gradientShift"></div>
            <div className="relative z-10 flex items-center justify-center h-full text-white text-xl font-bold">L</div>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-white/60 to-transparent rotate-45 animate-shine"></div>
          </div>
          <div>
            <h1 className="text-2xl font-bold rainbow-text" data-testid="logo-text">LawBandit</h1>
            <p className="text-gaming-purple text-sm">Ultimate Experience</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4" data-testid="sidebar-nav">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.path;
          
          return (
            <button
              key={item.path}
              onClick={() => {
                setActiveItem(item.path);
                console.log(`Navigation clicked: ${item.label}`);
              }}
              className={`
                w-full flex items-center gap-4 p-4 rounded-xl mb-2 text-left
                transition-all duration-400 relative overflow-hidden border border-transparent
                hover:translate-x-3 hover:scale-105 hover:border-gaming-purple/30
                ${isActive 
                  ? 'bg-gradient-to-r from-gaming-purple to-gaming-purple-light text-white shadow-lg shadow-gaming-purple/50' 
                  : 'text-muted-foreground hover:text-white hover:bg-gradient-to-r hover:from-gaming-purple/20 hover:to-gaming-purple-light/20'
                }
              `}
              data-testid={`nav-item-${item.path.slice(1) || 'home'}`}
            >
              {/* Sweep animation */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-gaming-purple/20 to-transparent translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-600"></div>
              
              <Icon 
                className={`w-6 h-6 transition-all duration-400 ${
                  isActive ? 'scale-125 rotate-15 drop-shadow-glow' : 'hover:scale-130 hover:rotate-15'
                }`} 
              />
              <span className="text-lg font-semibold relative z-10">{item.label}</span>
              
              {/* Active indicator */}
              {isActive && (
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-16 bg-white rounded-full shadow-glow" data-testid="active-indicator"></div>
              )}
            </button>
          );
        })}
      </nav>

      {/* User section placeholder */}
      <div className="p-6 border-t border-gaming-purple/20">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-gaming-purple/10 hover:bg-gaming-purple/20 transition-all cursor-pointer" data-testid="user-section">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gaming-purple to-gaming-cyan animate-pulse"></div>
          <div>
            <p className="text-white font-medium">Pro Gamer</p>
            <p className="text-gaming-purple text-sm">Level 42</p>
          </div>
        </div>
      </div>
    </div>
  );
}