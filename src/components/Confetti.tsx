const COLORS = ["bg-lime", "bg-primary", "bg-cyan", "bg-magenta"];

export function Confetti() {
  const pieces = Array.from({ length: 26 }, (_, i) => i);
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {pieces.map((i) => (
        <span
          key={i}
          className={`absolute top-0 size-2 rounded-[2px] animate-confetti ${COLORS[i % COLORS.length]}`}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${(i % 8) * 70}ms`,
          }}
        />
      ))}
    </div>
  );
}
