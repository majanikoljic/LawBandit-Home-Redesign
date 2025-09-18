import AchievementPopup from '../AchievementPopup';

export default function AchievementPopupExample() {
  return (
    <div className="h-screen w-full bg-background p-8">
      <h2 className="text-3xl font-bold text-foreground mb-4">Achievement System</h2>
      <p className="text-muted-foreground mb-8">
        Watch for achievement popups with scale/rotate animations and gradient styling
      </p>
      
      <AchievementPopup onShow={(achievement) => console.log('Achievement shown:', achievement)} />
    </div>
  );
}