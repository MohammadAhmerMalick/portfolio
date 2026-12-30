# Portfolio

Personal site for Mohammad Ahmer Malick, aimed at hiring managers and clients. The site has more than one page and will gain more.

## Content rules

- Site copy lives in code, and the code is the source of truth:
  - Identity and default SEO copy: `src/lib/site.ts`
  - Hero, services, projects, experience, and contact links: `src/lib/content.ts`
  - Skills and technology icons: `src/lib/technologies.ts`
- The owner adds facts over time (experience bullets, skills, projects, links). Keep what is there. Do not remove content because it is missing from this file.
- Do not invent statistics, clients, testimonials, certifications, project counts, or user counts. Ask the owner for any new fact.
- Do not add a personal photo or a photo placeholder.
- Do not add a testimonials or an education section.
- Do not use emojis as technology or skill icons. Use the Iconify sets in `astro.config.mjs` (devicon, coolicons).

## Stack

- Astro 7, Tailwind CSS 4, Biome
- Document head (title, description, canonical, Open Graph, Twitter, JSON-LD, favicons): `src/components/layout/Layout.astro`
- Public origin: `https://www.mohammadahmermalick.com` (no trailing slash in `site` config). Homepage: `https://www.mohammadahmermalick.com/`
- `astro.config.mjs` sets Astro `site` from `site.url`
- Project images live in `src/assets/projects/` and render through Astro `<Picture>` (AVIF with WebP fallback). Do not put them in `public/`.

## Identity

- Name: Mohammad Ahmer Malick
- Role: Full-stack Software Engineer
- Location: Not tied to a country. Do not state a current location. Open to opportunities worldwide.
- Availability: Immediately available
- Experience: 7+ years
- Email: mohammadahmermalick@gmail.com
- Phone and WhatsApp: +92 3494941593
- LinkedIn: https://www.linkedin.com/in/mohammadahmermalick
- GitHub: https://github.com/MohammadAhmerMalick
- GitHub Gist: https://gist.github.com/MohammadAhmerMalick

Hero headline: I build web apps that load fast and are ready to rank.

Hero summary: Hire a full-stack engineer who can take your product from Figma to production. 7+ years with React, Next.js, and Node.js, open to opportunities worldwide.

## Pages

- `/` (homepage), in this order: Navigation, Hero, Services, Featured projects (Work), Experience, Skills, Contact and footer. A quick-contact menu and a scroll-to-top button sit on every page.
- `/projects`: all projects.
- `404`: not-found page, `noindex`.
- New pages go in `src/pages/` and use `Layout.astro` with their own `title` and `description`.

Navigation: name and role, links to Services, Work, Experience, Skills, and Contact, plus a light/dark button and a "Download resume" button.

Hero: greeting line, headline, summary, "See the results" and "Download resume" buttons, a highlights carousel with two floating stat cards, and a technologies row. No personal photo.

Real numbers for stats and highlights: 7+ years, 4 markets (UAE, Oman, UK, Qatar), Core Web Vitals ~40% to ~91%, SEO score 100%, 40% less manual work (email-marketing dashboard).

## Projects

- AutoRent (https://autorent-me.com): multi-country car rental platform built from scratch with Next.js 15, React 19, TypeScript, and Tailwind. Lighthouse and Core Web Vitals improved from ~40% to ~91%, and the SEO score reached 100%.
- ServiceMyCar.com (https://servicemycar.com): enterprise car servicing platform across the UAE, Oman, the UK, and Qatar, with a real-time service tracking dashboard, document management, and CRM workflows.
- Poolaster (https://poolaster.com): Italian canteen platform with student and player ordering, a stipend credit wallet, and an admin dashboard for orders, the menu, and account approvals.

## Experience

Roles, newest first. Detailed bullets are in `src/lib/content.ts`.

- Full Stack Developer, Service My Car, Dubai, UAE, Jan 2023 – Jul 2026
- Full Stack Developer, Denovers, Remote International, Dec 2021 – Dec 2022
- Front End Developer, Phoenix Technologies, Pakistan, May 2021 – Nov 2021
- Web Developer, Bizz World Communications, Pakistan, Aug 2019 – Jan 2021

## Design

- Two themes, light and dark. Light is the default, whatever the device setting is. The button in the header switches the theme, and the site remembers that choice
- Light theme: white page background, white cards, near-black text, one accent color (`#003ed1`)
- Dark theme: blue-black page background (`#0a0e17`, also `themeColorDark` in `src/lib/site.ts`), slightly lighter cards (`#121824`), near-white text, a lighter blue accent for text (`#75a3f9`)
- Highlight cards stay `#003ed1` with white text in both themes (`--color-brand-fill`). The resume QR code stays dark on white, so phones can scan it
- Theme colors are variables in `src/styles/global.css` (`:root` for light, `.dark` for dark). Use their classes (`bg-background`, `bg-card`, `border-muted`, `text-primary`, `text-brand`) instead of fixed colors such as `bg-white`, and check changes in both themes
- The inline script in `Layout.astro` sets the theme before the first paint. Keep it inline, or the wrong theme flashes on load
- Black technology logos are inverted in dark mode. Add new ones to `BLACK_LOGOS` in `src/lib/icon-files.ts`
- Gradients are allowed (`from-brand-fill to-brand-deep` on highlight cards, soft radial glows on the page background)
- Font: Roboto (variable) for headings and body
- Rounded cards, subtle borders, soft shadows. No stock illustrations
- Contrast at least 4.5:1 in both themes, visible focus states, buttons at least 44px
- Content width and side padding come from `src/components/layout/Container.astro`
- Desktop around 1440px. Stack on tablet and phone with no horizontal scroll

## Formatting

- Do not run `biome check --write`, `biome format`, `pnpm format`, `pnpm biome`, Prettier, or any other formatter or auto-fixer on files.
- Only change the lines the task needs. Leave the surrounding code formatted as it is.
- If lint or format warnings come up, mention them instead of auto-fixing them.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
