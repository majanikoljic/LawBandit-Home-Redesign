import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  color: string;
}

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const createParticle = (id: number): Particle => ({
      id,
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 10,
      size: Math.random() * 4 + 2,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.5 + 0.3,
      color: ['#6366f1', '#8b5cf6', '#06b6d4'][Math.floor(Math.random() * 3)],
    });

    // Initialize particles
    const initialParticles = Array.from({ length: 20 }, (_, i) => createParticle(i));
    setParticles(initialParticles);

    // Animate particles
    const animateParticles = () => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: particle.y - particle.speed,
          opacity: particle.y < 100 ? particle.opacity * 0.98 : particle.opacity,
        })).filter(particle => particle.y > -10 && particle.opacity > 0.1)
      );
    };

    // Add new particles
    const addParticles = () => {
      setParticles(prev => {
        const newParticles = Array.from({ length: 2 }, (_, i) => 
          createParticle(Date.now() + i)
        );
        return [...prev, ...newParticles].slice(-30); // Keep max 30 particles
      });
    };

    const animationInterval = setInterval(animateParticles, 50);
    const spawnInterval = setInterval(addParticles, 500);

    return () => {
      clearInterval(animationInterval);
      clearInterval(spawnInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] particle-bg" data-testid="particle-background">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute rounded-full animate-float"
          style={{
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            background: `linear-gradient(45deg, ${particle.color}, rgba(255,255,255,0.5))`,
            opacity: particle.opacity,
            animationDelay: `${particle.id * 0.1}s`,
          }}
          data-testid={`particle-${particle.id}`}
        />
      ))}
    </div>
  );
}