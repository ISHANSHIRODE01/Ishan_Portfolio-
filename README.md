# Ishan Shirode | AI/ML engineer and Python developer

[View the portfolio](https://ishan-portfolio-two-psi.vercel.app/) · [Read the AI Knowledge Assistant case study](https://ishan-portfolio-two-psi.vercel.app/projects/1)

This Next.js portfolio presents my Python and machine learning work, including
a research assistant with passage citations and DriftGuard, a dashboard for
monitoring model drift. Each project has a detail page at `/projects/<id>`.

## Run locally

With Node.js and npm installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [the home page](http://localhost:3000) and follow a project link to
check the detail page. The site reads its content from local TypeScript files.

## Update the portfolio

| Content | File |
| --- | --- |
| Introduction, location and availability | [Home page](app/page.tsx) |
| Skills, jobs, highlights, certifications and email | [Profile data](data/profile.ts) |
| Project records and social links | [Site data](data/index.ts) |
| Navigation and résumé link | [Site header](components/SiteHeader.tsx) |
| Downloadable résumé | [PDF](public/Ishan_Shirode_Resume.pdf) |

Keep existing project IDs stable so shared case study links continue to work.
When replacing the résumé, keep the linked filename or update the header too.

## Check a release

Run `npm run lint` and `npm run build`. Stop the development server and run
`npm start` to preview the production build. Check the mobile menu, project
links, email address and downloaded PDF before publishing.

See the [MIT license](LICENSE).
