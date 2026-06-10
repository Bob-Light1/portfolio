"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Icon } from "@/components/ui/Icon";

export function ThemeToggle({ labelLight, labelDark }: { labelLight: string; labelDark: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // Avoid hydration mismatch: only reveal the resolved icon after mount.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  // Until mounted, resolvedTheme is undefined on the client, so derive nothing
  // theme-dependent during the first render to keep SSR and hydration in sync.
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      aria-label={mounted ? (isDark ? labelLight : labelDark) : undefined}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-fg-muted transition hover:text-fg"
    >
      {mounted ? (
        <Icon name={isDark ? "Sun" : "Moon"} className="h-4 w-4" />
      ) : (
        <span className="h-4 w-4" />
      )}
    </button>
  );
}
