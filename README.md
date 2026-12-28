# Priyanshu Patel | Retro desktop portfolio

The [portfolio](https://priyanshu-patel-portfolio.vercel.app/) runs at `/`. The desktop, recruiter summary and four project case studies share one Next.js page. Older URLs, including `/retro`, redirect to this page.

## Develop

Run `npm ci` and `npm run dev`. For a production check, run `npm run build` followed by `npm start`.

## Desktop links

- `/#recruiter` opens the printable recruiter summary.
- `/#digit` opens experience and education.
- `/#builder` lists projects. For example, `/#builder/lifeadmin-os` opens the LifeAdmin case study.
- `/#contact` opens contact details.

Edit the introduction in `public/README.txt`, role history in `lib/data.ts` and project content in `components/win95-portfolio.tsx`. Screenshots live in `public/retro/builds`.

## Deploy

The connected Vercel project uses the Next.js build preset. Branch pushes create previews and `main` deploys to production. The public GitHub stats endpoint at `/api/github` accepts an optional server-side `GITHUB_TOKEN`.
