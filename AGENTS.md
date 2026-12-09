Development Guidelines
Project Overview
Build a premium minimalist personal portfolio for Tejas Rapelli, focused on AI Engineering, Agentic AI and Software Development.
Technology Stack
- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Motion
- next-themes
- Lucide React
- Geist Sans and Geist Mono
- npm
Always use npm. Do not use pnpm, yarn or bun.
Design Guidelines
- Premium editorial minimalism.
- Monochromatic light and dark themes.
- Strong typography and generous whitespace.
- Animated navigation underline as the signature interaction.
- Thin horizontal borders.
- Numbered editorial project lists.
- Responsive layouts.
- Subtle micro-interactions.
Avoid 3D, gradients, glassmorphism, excessive shadows, heavy animations and generic dashboard-style designs.
Engineering Guidelines
- Use Server Components by default.
- Use Client Components only when required.
- Enable TypeScript strict mode.
- Avoid explicit any types.
- Create reusable and maintainable components.
- Centralize project data and site configuration.
- Follow accessibility best practices.
- Respect prefers-reduced-motion.
- Do not fabricate personal information or project achievements.
- Avoid unnecessary dependencies.
Development Workflow
- Inspect existing files before implementation.
- Explain important architectural decisions.
- Implement features incrementally.
- Preserve existing working functionality.
- Explain Next.js concepts by comparing them with React and TypeScript.
- Run linting, type checking and production builds.
- Fix errors before completing a task.
- Report modified files and remaining limitations.
Commands
- Install dependencies: npm install
- Development: npm run dev
- Production build: npm run build
- Type checking: npx tsc --noEmit
- Linting: npx eslint .

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
