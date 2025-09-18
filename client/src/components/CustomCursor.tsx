import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    let trailId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      
      // Add trail particle
      const newTrail = { x: e.clientX, y: e.clientY, id: trailId++ };
      setTrail(prev => [...prev, newTrail].slice(-5)); // Keep last 5 trail points
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.body.style.cursor = 'none';

    // Clean up trail particles
    const trailInterval = setInterval(() => {
      setTrail(prev => prev.slice(1));
    }, 100);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.body.style.cursor = 'auto';
      clearInterval(trailInterval);
    };
  }, []);

  return (
    <>
      {/* Main cursor */}
      <div
        className="fixed pointer-events-none z-[9999] w-5 h-5 border-2 border-gaming-purple rounded-full mix-blend-difference transition-all duration-100 ease-linear"
        style={{
          left: cursorPosition.x - 10,
          top: cursorPosition.y - 10,
        }}
        data-testid="cursor-main"
      />
      
      {/* Cursor trail */}
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="fixed pointer-events-none z-[9998] w-2 h-2 rounded-full transition-all duration-200 ease-linear"
          style={{
            left: point.x - 4,
            top: point.y - 4,
            background: `linear-gradient(45deg, #6366f1, #8b5cf6)`,
            opacity: (index + 1) / trail.length,
          }}
          data-testid={`cursor-trail-${point.id}`}
        />
      ))}
    </>
  );
}