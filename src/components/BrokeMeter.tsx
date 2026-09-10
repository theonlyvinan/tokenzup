type Props = { value: number; compact?: boolean };

function face(value: number) {
  if (value >= 80) return "🤩";
  if (value >= 60) return "😎";
  if (value >= 40) return "🙂";
  if (value >= 20) return "😮‍💨";
  return "💀";
}

export function BrokeMeter({ value, compact }: Props) {
  const v = Math.max(0, Math.min(100, value));
  const color = v >= 60 ? "bg-lime" : v >= 30 ? "bg-primary" : "bg-magenta";

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-lg leading-none">{face(v)}</span>
        <div className="h-2 w-20 overflow-hidden rounded-full bg-foreground/10 ring-1 ring-border">
          <div
            className={`h-full rounded-full transition-all duration-500 ${color}`}
            style={{ width: `${v}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-foreground/5 text-4xl ring-1 ring-border">
        {face(v)}
      </div>
      <div className="flex-1">
        <div className="h-3 overflow-hidden rounded-full bg-foreground/10 ring-1 ring-border">
          <div
            className={`h-full rounded-full transition-all duration-500 ${color}`}
            style={{ width: `${v}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[11px] uppercase tracking-wider text-muted-foreground">
          <span>broke</span>
          <span>hyped</span>
        </div>
      </div>
    </div>
  );
}
