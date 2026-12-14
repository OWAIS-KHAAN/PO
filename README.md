# M. Owais Khan — portfolio

A responsive Next.js portfolio for full stack software development, mobile products, and data analytics. Content lives in `src/data/`; the UI is in `src/components/sections/portfolio.tsx` and `src/app/globals.css`.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. The portfolio itself works without Google credentials. Contact messages are accepted only when the Google Sheets integration is configured; until then the form displays a direct email link. Moki is a local portfolio assistant with built-in answers; it does not call an AI service or store chat messages.

## Contact form setup

Follow [GOOGLE_SHEETS_SETUP.md](./GOOGLE_SHEETS_SETUP.md) to create a service account, grant it access to the configured spreadsheet, and set its private key. Never place service account credentials in client code or commit a real `.env.local` file.

## Content and assets

- Profile, biography, email, and links: `src/data/profile.ts`
- Technical and analytics skills: `src/data/skills.ts`, `src/data/analytics-skills.ts`
- Experience, projects, education, and certifications: separate files in `src/data/`
- Profile image: `public/images/owais-khan.png`
- CV PDF and accessible text transcript: `public/cv/`

The downloadable CV PDF is the source supplied by Muhammad Owais Khan. Its work and project summaries are reflected in the corresponding portfolio sections; employment dates were not listed in that CV.

The six analytics gallery entries are project ideas, not completed work. Skill levels are unassigned; ASP.NET Core is explicitly labeled as a learning area.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploy

Deploy the repository to Vercel, set `NEXT_PUBLIC_SITE_URL` to the public site URL, and add the three Google Sheets variables from `.env.example` in the project environment settings. Deploy a preview first and verify a test form submission creates one `New` row before promoting it.

The included rate limiter is process-local. For multi-instance or high-volume deployments, replace it with a shared store such as a managed Redis/KV service so limits apply across instances.
