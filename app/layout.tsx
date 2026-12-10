import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import { Container } from "./components/container";
import { MagneticButtons } from "./components/magnetic-buttons";
import { Navigation } from "./components/navigation";
import { ThemeProvider } from "./components/theme-provider";
import { TransitionStatus, TransitionStatusProvider } from "./components/transition-status";
import { AgentIcon } from "./components/agent-icon";
import { site } from "./site";
import { metadataBase, portfolioMetadata } from "./metadata";
import "./globals.css";

const fredoka = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });

export const metadata: Metadata = {
  ...portfolioMetadata("/"),
  metadataBase,
  icons: { icon: "/images/agent-icon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={fredoka.variable}>
      <body className="app-shell bg-background font-sans text-foreground sm:border-2 sm:border-divider">
        <ThemeProvider>
          <TransitionStatusProvider>
            <MagneticButtons />
            <a className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-background focus:p-3" href="#main">
              Skip to content
            </a>
            <Navigation />
            <main id="main" tabIndex={-1} className="relative isolate min-w-0">{children}</main>
            <footer className="border-t-2 border-divider bg-title-bar">
              <Container className="flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-1 py-1 text-sm">
                <span className="flex items-center gap-2"><AgentIcon size={18} /><TransitionStatus /></span>
                <span>© {site.name}</span>
              </Container>
            </footer>
          </TransitionStatusProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
