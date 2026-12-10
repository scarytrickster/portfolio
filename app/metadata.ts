import type { Metadata } from "next";
import { site, navigation } from "./site";

type PortfolioPath = (typeof navigation)[number]["href"];

export const metadataBase = process.env.PORTFOLIO_URL
  ? new URL(process.env.PORTFOLIO_URL)
  : undefined;

const descriptions: Record<PortfolioPath, string> = {
  "/": "Tejas Rapelli’s portfolio, featuring projects in artificial intelligence, autonomous agents, and software engineering.",
  "/projects": "Explore Tejas Rapelli’s NanoCode, Agentic RAG, and Agentic Commerce projects.",
  "/about": "Learn about Tejas Rapelli’s Computer Science and Engineering education, interests, and technical skills.",
  "/contact": "Contact Tejas Rapelli about internships, projects, or AI and software engineering.",
};

export function portfolioMetadata(path: PortfolioPath, title?: string): Metadata {
  const description = descriptions[path];

  return {
    title: title ?? { default: site.name, template: `%s | ${site.name}` },
    description,
    openGraph: {
      type: "website",
      siteName: site.name,
      title: title ? `${title} | ${site.name}` : site.name,
      description,
      ...(metadataBase && {
        url: path,
        images: [{
          url: "/images/portfolio-preview.png",
          width: 1200,
          height: 630,
          alt: "Tejas Rapelli’s portfolio with Agent_01, a waving retro computer robot.",
        }],
      }),
    },
    ...(metadataBase && { alternates: { canonical: path } }),
  };
}
