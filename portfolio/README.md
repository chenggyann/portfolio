# Luke's Portfolio

My personal portfolio website, built with Next.js 15 (App Router), React 19,
TypeScript and Tailwind CSS v4. Deployed on Vercel.

## Sections

- **Hero** – intro with an animated typing effect for my roles
- **About** – background and quick facts
- **Skills** – languages, frontend, backend and tooling
- **Projects** – featured work with links to source and live demos
- **Contact** – email and social links

## Editing my content

All personal content (name, bio, skills, projects, socials) lives in one place:

```
src/lib/data.ts
```

Update that file to change what appears across the site.

## Running locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Deploying

Pushing to the `main` branch on GitHub triggers an automatic deploy on Vercel.
