import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import MusicPlayer from "@/components/MusicPlayer";

export const metadata: Metadata = {
  title: "WHO MADE THIS",
  description: "Premium High-End Music Platform",
  manifest: "/manifest.json",
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="app-container">
            {children}
          </div>
          <MusicPlayer />
        </Providers>
      </body>
    </html>
  );
}
