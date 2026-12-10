# Tejas Rapelli — Portfolio

A Next.js portfolio focused on AI engineering, agentic AI, and software development.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```sh
npx eslint .
npx tsc --noEmit
npm run build
```

On a fresh checkout, run `npm run dev` or `npm run build` first to generate the Next.js route types. The build fetches Inter and Geist Mono through `next/font` and serves them locally at runtime.

On Windows PowerShell with script execution disabled, use `npm.cmd` and `npx.cmd` for the same commands.

## Production

Use a Node.js version supported by the installed Next.js release. On a Next.js host, select npm as the package manager and use `npm run build` as the build command. Set `PORTFOLIO_URL` at build time to the site's public HTTPS origin to generate canonical URLs and absolute Open Graph image URLs. The variable is optional for local development.

To run the production build on a Node.js host:

```sh
npm ci
npm run build
npm run start
```

Configure the host or reverse proxy to serve the app on your HTTPS domain.
