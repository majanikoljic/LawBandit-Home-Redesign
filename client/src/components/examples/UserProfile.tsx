import UserProfile from '../UserProfile';

export default function UserProfileExample() {
  return (
    <div className="h-screen w-full bg-background p-8">
      <h2 className="text-3xl font-bold text-foreground mb-8">User Profile Card</h2>
      
      <div className="max-w-sm">
        <UserProfile />
      </div>
      
      <p className="text-muted-foreground mt-6">
        Hover over the profile card to see animated effects and glowing interactions
      </p>
    </div>
  );
}