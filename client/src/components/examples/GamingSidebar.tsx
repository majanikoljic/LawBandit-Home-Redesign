import GamingSidebar from '../GamingSidebar';

export default function GamingSidebarExample() {
  return (
    <div className="flex h-screen bg-background">
      <GamingSidebar />
      <div className="flex-1 p-8">
        <h2 className="text-3xl font-bold text-foreground mb-4">Gaming Sidebar</h2>
        <p className="text-muted-foreground">
          Interactive navigation with glass morphism effects, energy borders, and 3D hover animations
        </p>
      </div>
    </div>
  );
}