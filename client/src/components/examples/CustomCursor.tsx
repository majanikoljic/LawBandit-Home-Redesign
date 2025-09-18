import CustomCursor from '../CustomCursor';

export default function CustomCursorExample() {
  return (
    <div className="h-screen w-full bg-background relative">
      <CustomCursor />
      <div className="p-8 text-foreground">
        <h2 className="text-2xl font-bold mb-4">Move your mouse around!</h2>
        <p className="text-muted-foreground">Experience the custom gaming cursor with trail effects</p>
      </div>
    </div>
  );
}