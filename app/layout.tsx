import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Container } from "./components/container";
import { Navigation } from "./components/navigation";
import { ThemeProvider } from "./components/theme-provider";
import { site } from "./site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.introduction,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
        <ThemeProvider>
          <a className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-background focus:p-3" href="#main">
            Skip to content
          </a>
          <Navigation />
          <main id="main" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <footer className="shrink-0">
            <Container className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-divider py-3.5 text-xs text-secondary">
              <span>{site.name}</span>
              <span>{site.location}</span>
            </Container>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
