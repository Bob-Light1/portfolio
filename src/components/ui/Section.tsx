import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  id?: string;
  kicker?: string;
  title?: string;
  children: ReactNode;
  className?: string;
  soft?: boolean;
  center?: boolean;
};

export function Section({ id, kicker, title, children, className = "", soft = false, center = false }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-20 sm:py-28 ${soft ? "bg-bg-soft" : "bg-bg"} ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {(kicker || title) && (
          <Reveal className={`mb-12 ${center ? "text-center" : ""}`}>
            {kicker && (
              <p className="mb-2 font-mono text-sm font-medium uppercase tracking-widest text-primary">
                {kicker}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            )}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
