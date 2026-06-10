"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

export function ThemeProvider({ children, ...props }: ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      // next-themes injects an inline anti-FOUC <script> but doesn't vary its
      // `type` between server and client, so React 19 warns on every client
      // render. Mark it executable during SSR and inert (text/plain) on the
      // client per the Next.js "preventing flash" guide; the library already
      // sets suppressHydrationWarning to absorb the resulting type mismatch.
      scriptProps={{ type: typeof window === "undefined" ? "text/javascript" : "text/plain" }}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
