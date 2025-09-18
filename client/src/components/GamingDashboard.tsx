import { useState } from 'react';
import CustomCursor from './CustomCursor';
import ParticleBackground from './ParticleBackground';
import GamingSidebar from './GamingSidebar';
import AchievementPopup from './AchievementPopup';
import UserProfile from './UserProfile';
import ProgressBar from './ProgressBar';
import GameCard from './GameCard';
import SoundWave from './SoundWave';

// TODO: remove mock functionality
const mockGames = [
  {
    title: "Cyber Strike",
    description: "Intense multiplayer battles in a cyberpunk world",
    players: "1-16", 
    duration: "30 min",
    rating: 5,
    imageGradient: "from-gaming-purple via-gaming-purple-light to-gaming-cyan",
    featured: true,
  },
  {
    title: "Neon Racer",
    description: "High-speed racing through neon-lit city streets",
    players: "1-8",
    duration: "15 min", 
    rating: 4,
    imageGradient: "from-gaming-cyan via-gaming-purple to-gaming-purple-light",
  },
  {
    title: "Galaxy Wars",
    description: "Epic space battles across the universe",
    players: "2-12",
    duration: "45 min",
    rating: 5,
    imageGradient: "from-gaming-orange via-gaming-red to-gaming-purple",
  },
];

export default function GamingDashboard() {
  const [isAudioPlaying, setIsAudioPlaying] = useState(true);

  return (
    <div className="min-h-screen bg-background cursor-none overflow-x-hidden" data-testid="gaming-dashboard">
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Particle Background */}
      <ParticleBackground />
      
      {/* Achievement System */}
      <AchievementPopup />
      
      {/* Main Layout */}
      <div className="flex h-screen relative z-10">
        {/* Sidebar */}
        <GamingSidebar />
        
        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          {/* Header */}
          <header className="mb-8" data-testid="dashboard-header">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold rainbow-text mb-2">Gaming Hub</h1>
                <p className="text-muted-foreground">Welcome back, Legendary Warrior</p>
              </div>
              
              {/* Audio indicator */}
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">Audio Status:</span>
                <SoundWave 
                  bars={6} 
                  size="sm" 
                  color="purple" 
                  animated={isAudioPlaying}
                />
                <button
                  onClick={() => {
                    setIsAudioPlaying(!isAudioPlaying);
                    console.log(`Audio ${!isAudioPlaying ? 'enabled' : 'disabled'}`);
                  }}
                  className="text-sm text-gaming-purple hover:text-gaming-purple-light transition-colors"
                  data-testid="audio-toggle"
                >
                  {isAudioPlaying ? 'Mute' : 'Unmute'}
                </button>
              </div>
            </div>
          </header>

          {/* Stats Section */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8" data-testid="stats-section">
            {/* User Profile */}
            <div className="lg:col-span-1">
              <UserProfile />
            </div>
            
            {/* Progress Bars */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-2xl font-bold text-foreground mb-4">Your Progress</h2>
              <ProgressBar label="Combat Experience" value={1847} maxValue={2500} color="purple" />
              <ProgressBar label="Racing Skill" value={2100} maxValue={3000} color="cyan" />
              <ProgressBar label="Strategy Points" value={850} maxValue={1000} color="orange" />
              <ProgressBar label="Achievement Score" value={1200} maxValue={1500} color="red" />
            </div>
          </section>

          {/* Games Grid */}
          <section data-testid="games-section">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-foreground">Featured Games</h2>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Live Games:</span>
                <SoundWave bars={4} size="sm" color="cyan" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {mockGames.map((game, index) => (
                <GameCard key={index} {...game} />
              ))}
            </div>
          </section>

          {/* Quick Actions */}
          <section className="mt-12" data-testid="quick-actions">
            <h2 className="text-2xl font-bold text-foreground mb-6">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Find Match', color: 'gaming-purple' },
                { label: 'View Stats', color: 'gaming-cyan' },
                { label: 'Tournaments', color: 'gaming-orange' },
                { label: 'Settings', color: 'gaming-red' },
              ].map((action, index) => (
                <button
                  key={action.label}
                  onClick={() => console.log(`${action.label} clicked`)}
                  className={`
                    p-6 rounded-xl bg-${action.color}/10 border border-${action.color}/30
                    hover:bg-${action.color}/20 hover:scale-105 transition-all duration-300
                    text-white font-semibold
                  `}
                  data-testid={`action-${action.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}