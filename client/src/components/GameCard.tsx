import { useState } from 'react';
import { Play, Star, Users, Clock } from 'lucide-react';

interface GameCardProps {
  title: string;
  description: string;
  players: string;
  duration: string;
  rating: number;
  imageGradient: string;
  featured?: boolean;
}

export default function GameCard({ 
  title, 
  description, 
  players, 
  duration, 
  rating, 
  imageGradient,
  featured = false 
}: GameCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`
        relative group cursor-pointer transition-all duration-500 transform-gpu
        ${isHovered ? 'scale-105 -rotate-1' : 'scale-100 rotate-0'}
        ${featured ? 'ring-2 ring-gaming-purple/50' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => console.log(`Game clicked: ${title}`)}
      data-testid={`game-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {/* Card Container */}
      <div className={`
        bg-card rounded-2xl overflow-hidden border border-card-border
        shadow-lg hover:shadow-2xl hover:shadow-gaming-purple/25
        transition-all duration-500
        ${isHovered ? 'border-gaming-purple/50' : ''}
      `}>
        
        {/* Game Image/Gradient */}
        <div className={`
          h-48 bg-gradient-to-br ${imageGradient} relative overflow-hidden
        `}>
          {/* Animated overlay */}
          <div className={`
            absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
            transform -skew-x-12 transition-transform duration-1000
            ${isHovered ? 'translate-x-full' : 'translate-x-[-100%]'}
          `} />
          
          {/* Play button overlay */}
          <div className={`
            absolute inset-0 flex items-center justify-center
            bg-black/30 transition-opacity duration-300
            ${isHovered ? 'opacity-100' : 'opacity-0'}
          `}>
            <div className="w-16 h-16 bg-gaming-purple/90 rounded-full flex items-center justify-center backdrop-blur-sm hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
            </div>
          </div>

          {/* Featured badge */}
          {featured && (
            <div className="absolute top-4 right-4">
              <div className="bg-gaming-orange/90 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                FEATURED
              </div>
            </div>
          )}

          {/* Floating particles effect */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className={`
                  absolute w-2 h-2 bg-white/30 rounded-full
                  transition-all duration-1000
                  ${isHovered ? 'animate-float' : 'opacity-0'}
                `}
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + i * 10}%`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6 space-y-4">
          {/* Title */}
          <h3 className="text-xl font-bold text-foreground group-hover:text-gaming-purple transition-colors" data-testid="card-title">
            {title}
          </h3>

          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed" data-testid="card-description">
            {description}
          </p>

          {/* Stats Row */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="w-4 h-4" />
                <span data-testid="card-players">{players}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span data-testid="card-duration">{duration}</span>
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < rating ? 'text-gaming-orange fill-current' : 'text-muted-foreground'
                  }`}
                />
              ))}
              <span className="ml-1 text-muted-foreground" data-testid="card-rating">
                {rating}.0
              </span>
            </div>
          </div>

          {/* Action Button */}
          <button className={`
            w-full py-3 bg-gradient-to-r from-gaming-purple to-gaming-purple-light
            text-white font-semibold rounded-lg transition-all duration-300
            hover:shadow-lg hover:shadow-gaming-purple/50 hover:scale-105
            ${isHovered ? 'animate-pulse' : ''}
          `}>
            Play Now
          </button>
        </div>
      </div>

      {/* 3D Floating effect */}
      <div className={`
        absolute inset-0 rounded-2xl border border-gaming-purple/20 pointer-events-none
        transition-all duration-500 transform-gpu
        ${isHovered ? 'translate-y-[-4px] translate-x-2 opacity-60' : 'translate-y-0 translate-x-0 opacity-0'}
      `} />
    </div>
  );
}