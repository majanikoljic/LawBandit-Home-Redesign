import { useState } from 'react';
import { FileText, Clock } from 'lucide-react';

interface NoteCardProps {
  title: string;
  timeAgo: string;
  category?: string;
  preview?: string;
}

export default function NoteCard({ title, timeAgo, category = "HOME", preview }: NoteCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={`
        relative group cursor-pointer transition-all duration-500 transform-gpu
        ${isHovered ? 'scale-105 -rotate-1' : 'scale-100 rotate-0'}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => console.log(`Note clicked: ${title}`)}
      data-testid={`note-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {/* Card Container */}
      <div className={`
        bg-card rounded-2xl p-6 border border-card-border min-h-[200px]
        shadow-lg hover:shadow-2xl hover:shadow-gaming-purple/25
        transition-all duration-500 relative overflow-hidden
        ${isHovered ? 'border-gaming-purple/50' : ''}
      `}>
        
        {/* Animated background sweep */}
        <div className={`
          absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-gaming-purple/10 to-transparent
          transform transition-transform duration-1000
          ${isHovered ? 'translate-x-full' : 'translate-x-[-100%]'}
        `} />

        {/* Category Badge */}
        <div className="mb-4">
          <span className="inline-block px-3 py-1 bg-gaming-purple/20 text-gaming-purple text-xs font-semibold rounded-full border border-gaming-purple/30">
            {category}
          </span>
        </div>

        {/* Note Content */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-start gap-3">
            <div className={`
              w-10 h-10 rounded-lg bg-gradient-to-br from-gaming-purple to-gaming-purple-light
              flex items-center justify-center text-white transition-transform duration-300
              ${isHovered ? 'scale-110 rotate-12' : ''}
            `}>
              <FileText className="w-5 h-5" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-xl font-bold text-foreground group-hover:text-gaming-purple transition-colors mb-2" data-testid="note-title">
                {title}
              </h3>
              
              {preview && (
                <p className="text-muted-foreground text-sm line-clamp-3 mb-3">
                  {preview}
                </p>
              )}
            </div>
          </div>

          {/* Time ago */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span data-testid="note-time">{timeAgo}</span>
          </div>

          {/* Progress dots */}
          <div className="flex gap-2 mt-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`
                  w-2 h-2 rounded-full transition-all duration-300
                  ${i === 0 ? 'bg-gaming-purple' : i === 1 ? 'bg-gaming-purple/50' : 'bg-gaming-purple/20'}
                  ${isHovered ? 'animate-pulse' : ''}
                `}
              />
            ))}
          </div>
        </div>

        {/* Floating particles effect */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className={`
                absolute w-1 h-1 bg-gaming-purple/30 rounded-full
                transition-all duration-1000
                ${isHovered ? 'animate-float' : 'opacity-0'}
              `}
              style={{
                left: `${30 + i * 25}%`,
                top: `${20 + i * 15}%`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* 3D shadow effect */}
      <div className={`
        absolute inset-0 rounded-2xl border border-gaming-purple/20 pointer-events-none
        transition-all duration-500 transform-gpu
        ${isHovered ? 'translate-y-[-2px] translate-x-1 opacity-40' : 'translate-y-0 translate-x-0 opacity-0'}
      `} />
    </div>
  );
}