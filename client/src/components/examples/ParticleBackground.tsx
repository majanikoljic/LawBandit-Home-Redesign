import ParticleBackground from '../ParticleBackground';

export default function ParticleBackgroundExample() {
  return (
    <div className="h-screen w-full bg-background relative overflow-hidden">
      <ParticleBackground />
      <div className="relative z-10 p-8 text-foreground">
        <h2 className="text-3xl font-bold mb-4 rainbow-text">Particle System Active</h2>
        <p className="text-muted-foreground">Watch the animated particles float upward with stunning gradients</p>
      </div>
    </div>
  );
}