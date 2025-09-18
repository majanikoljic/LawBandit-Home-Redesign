import { useState } from 'react';
import CustomCursor from './CustomCursor';
import ParticleBackground from './ParticleBackground';
import GamingSidebar from './GamingSidebar';
import AchievementPopup from './AchievementPopup';
import NoteCard from './NoteCard';
import StudyStats from './StudyStats';
import SoundWave from './SoundWave';

// TODO: remove mock functionality
const mockNotes = [
  {
    title: "Home",
    timeAgo: "23 hours ago",
    category: "HOME",
    preview: "Welcome to LawBandit! This is your home base for organizing all your legal studies and notes.",
  },
  {
    title: "Constitutional Law",
    timeAgo: "2 days ago", 
    category: "LAW",
    preview: "Overview of constitutional principles, separation of powers, and fundamental rights analysis.",
  },
  {
    title: "Contract Formation",
    timeAgo: "1 week ago",
    category: "CONTRACT",
    preview: "Key elements: offer, acceptance, consideration, and capacity. Essential for understanding contract law.",
  },
];

export default function LawBanditDashboard() {
  const [isStudying, setIsStudying] = useState(false);

  return (
    <div className="min-h-screen bg-background cursor-none overflow-x-hidden" data-testid="lawbandit-dashboard">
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
                <h1 className="text-4xl font-bold rainbow-text mb-2">Recent Notes</h1>
                <p className="text-muted-foreground">Your study materials and legal notes</p>
              </div>
              
              {/* Notes button */}
              <button 
                className="px-6 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                onClick={() => console.log('Notes button clicked')}
                data-testid="notes-button"
              >
                Notes
              </button>
            </div>
          </header>

          {/* Recent Notes Grid */}
          <section className="mb-12" data-testid="notes-section">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockNotes.map((note, index) => (
                <NoteCard key={index} {...note} />
              ))}
            </div>
          </section>

          {/* Study Statistics */}
          <section data-testid="study-stats-section">
            <StudyStats 
              totalTime="0h 0m"
              averagePerDay="0m"
              bestDay="0m"
              currentStreak={0}
            />
          </section>

          {/* Study Status Indicator */}
          <section className="mt-12 text-center" data-testid="study-status">
            <div className="flex items-center justify-center gap-4">
              <span className="text-muted-foreground">Study Session:</span>
              <SoundWave 
                bars={6} 
                size="md" 
                color="purple" 
                animated={isStudying}
              />
              <button
                onClick={() => {
                  setIsStudying(!isStudying);
                  console.log(`Study session ${!isStudying ? 'started' : 'stopped'}`);
                }}
                className={`
                  px-6 py-3 rounded-lg font-semibold transition-all duration-300
                  ${isStudying 
                    ? 'bg-gaming-red text-white hover:bg-gaming-red/80' 
                    : 'bg-gaming-purple text-white hover:bg-gaming-purple-light'
                  }
                `}
                data-testid="study-toggle"
              >
                {isStudying ? 'Stop Studying' : 'Start Studying'}
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}