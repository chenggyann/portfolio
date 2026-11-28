# Luke Lee · Portfolio

A static Next.js portfolio with case studies covering student-team software development, an EV charging testbed, personal software and QA work.

## Run locally

```bash
npm ci
npm run dev
npm run build
```

The development server uses http://localhost:3000. The production build generates a static website in `out/`. It requires no API keys, database, environment variables or Next.js server.

If you have the archive with `out/` included, run `python -m http.server 3000 --directory out` from the extracted folder to preview the production export without installing npm dependencies.

## Update the portfolio

- `src/lib/data.ts` contains the profile, technologies and case studies.
- `src/app/globals.css` controls the layout and visual styles.
- `src/app/work/[slug]/page.tsx` renders the individual project pages.

For Vercel, keep the repository's existing Next.js app root and use the framework's build settings. For a static host, publish the contents of `out/`.
