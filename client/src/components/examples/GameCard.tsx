import GameCard from '../GameCard';

const mockGames = [
  {
    title: "Cyber Warriors",
    description: "Battle in a futuristic world with advanced weapons and abilities",
    players: "1-8",
    duration: "45 min",
    rating: 5,
    imageGradient: "from-gaming-purple via-gaming-purple-light to-gaming-cyan",
    featured: true,
  },
  {
    title: "Neon Racing",
    description: "High-speed racing through neon-lit city streets",
    players: "1-4", 
    duration: "20 min",
    rating: 4,
    imageGradient: "from-gaming-cyan via-gaming-purple to-gaming-purple-light",
  },
  {
    title: "Space Conquest",
    description: "Explore galaxies and conquer alien worlds",
    players: "2-6",
    duration: "60 min", 
    rating: 5,
    imageGradient: "from-gaming-orange via-gaming-red to-gaming-purple",
  },
];

export default function GameCardExample() {
  return (
    <div className="h-screen w-full bg-background p-8">
      <h2 className="text-3xl font-bold text-foreground mb-8">Game Cards</h2>
      <p className="text-muted-foreground mb-8">
        Interactive cards with 3D hover effects, floating animations, and gradient overlays
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockGames.map((game, index) => (
          <GameCard key={index} {...game} />
        ))}
      </div>
    </div>
  );
}