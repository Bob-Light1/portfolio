import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Small stagger (seconds) applied as an animation delay where supported. */
  delay?: number;
  className?: string;
};

/**
 * Reveal wrapper. Content is always visible by default — the entrance
 * animation is purely additive (CSS scroll-driven, see globals.css), so it can
 * never leave content hidden, even without JS.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const style = delay ? ({ animationDelay: `${delay}s` } as CSSProperties) : undefined;
  return (
    <div data-reveal className={className} style={style}>
      {children}
    </div>
  );
}
