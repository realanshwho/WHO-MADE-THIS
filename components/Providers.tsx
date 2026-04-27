"use client";

import { MusicProvider } from "@/context/MusicContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MusicProvider>
      {children}
    </MusicProvider>
  );
}
