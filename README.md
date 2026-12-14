# Scudio Marketing Website

The official public website for [Scudio](https://www.scudio.org), a product by Novoken.

Scudio helps students capture, organize, understand, and preserve their educational journey.

## Technology

- Next.js App Router
- React
- TypeScript
- CSS
- pnpm
- Node.js

## Local Development

Use the Node.js version specified in `.node-version` and the pnpm version specified in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open http://localhost:3000.

## Quality Checks

```sh
pnpm check
pnpm audit --prod
```

The quality gate includes TypeScript, ESLint, and the production build.

## Public Routes

| Route | Purpose |
|---|---|
| `/` | Product overview and downloads |
| `/support` | Product support |
| `/contact` | Contact information |
| `/robots.txt` | Search engine crawling |
| `/sitemap.xml` | Search engine discovery |
| `/opengraph-image` | Social sharing preview |

## Deployment

The website is deployed through Vercel.

Production domain: https://www.scudio.org

```sh
pnpm build
```

The `main` branch is the production deployment branch.

## Security and Privacy

Security headers are configured in `next.config.ts`.

Content Security Policy is currently in report-only mode.

The website does not use analytics, tracking, cookies, or third-party scripts.

## Maintenance

- Use American English.
- Preserve Scudio's brand identity.
- Use genuine application screenshots and official store badges.
- Keep product information, download links, and SEO metadata accurate.
- Do not advertise unreleased functionality.
- Verify dependency compatibility before upgrading.

## Copyright

© 2026 Aayan Baig. All rights reserved.

A product by Novoken.