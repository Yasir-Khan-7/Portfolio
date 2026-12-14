import type { NextConfig } from 'next'

/**
 * Two ways to build:
 *
 *  - On Vercel (the live site): a normal Next.js build, so the "Ask" assistant's
 *    server route can run and keep its API key private.
 *  - Everywhere else (local `out/`, the GitHub Pages mirror): a static export.
 *    A static export cannot contain server routes, so they are named
 *    `*.server.ts` and only picked up when the server build is on.
 *
 * GitHub Pages serves this repo from a project subpath, so the deploy workflow
 * builds with NEXT_PUBLIC_BASE_PATH=/Portfolio. Locally, and on Vercel or any
 * root domain, leave it unset.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const withServer = Boolean(process.env.VERCEL) && !basePath

const config: NextConfig = {
  ...(withServer ? { pageExtensions: ['server.ts', 'tsx', 'ts'] } : { output: 'export' as const }),
  basePath,
  images: { unoptimized: true },
  trailingSlash: false,
  reactStrictMode: true,
}

export default config
