export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-[1] overflow-hidden">
      <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] animate-[gradientMove_20s_linear_infinite] bg-gradient-radial from-primary/5 via-transparent to-transparent" />
    </div>
  );
}