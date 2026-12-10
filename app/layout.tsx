import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { Container } from "./components/container";
import { LiquidSurface } from "./components/liquid-surface";
import { Navigation } from "./components/navigation";
import { ThemeProvider } from "./components/theme-provider";
import { TransitionStatus, TransitionStatusProvider } from "./components/transition-status";
import { AgentIcon } from "./components/agent-icon";
import { site } from "./site";
import { metadataBase, portfolioMetadata } from "./metadata";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  ...portfolioMetadata("/"),
  metadataBase,
  icons: { icon: "/images/agent-icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${mono.variable}`}>
      <body className="app-shell bg-background font-sans text-foreground">
        <ThemeProvider>
          <TransitionStatusProvider>
            <LiquidSurface />
            <a className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-background focus:p-3" href="#main">
              Skip to content
            </a>
            <Navigation />
            <main id="main" tabIndex={-1} className="relative isolate flex min-h-0 min-w-0 flex-1 flex-col">{children}</main>
            <footer className="shrink-0 border-t border-divider bg-title-bar">
              <Container className="flex min-h-[2.125rem] flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1 text-meta">
                <span className="flex items-center gap-2"><AgentIcon size={18} /><TransitionStatus /></span>
                <span>© 2026 {site.name}</span>
              </Container>
            </footer>
          </TransitionStatusProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
