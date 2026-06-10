type ProjectVisualProps = {
  name: string;
  gradient: [string, string];
  className?: string;
};

/**
 * Branded gradient placeholder shown until a real screenshot/cover is added.
 * Avoids broken images while keeping a polished, on-brand look.
 */
export function ProjectVisual({ name, gradient, className = "" }: ProjectVisualProps) {
  const initials = name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundImage: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
      aria-hidden
    >
      <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
      <span className="relative font-display text-5xl font-bold text-white/90 drop-shadow">{initials}</span>
    </div>
  );
}
