import type { Metadata } from "next";
import { AppearanceSync } from "@/components/appearance-sync";
import { appearanceScript } from "@/lib/accent";
import "./globals.css";

export const metadata: Metadata = {
  title: {default: "Interview Pal — Your practice space", template: "%s · Interview Pal"},
  description: "A personal workspace for coding practice, behavioral stories, and thoughtful mock interviews.",
  robots: {index: false, follow: false},
};
export default function RootLayout({children}: {children: React.ReactNode}) {
  // The inline script applies the saved theme and accent before first paint.
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html: appearanceScript}}/></head><body><AppearanceSync/>{children}</body></html>;
}
