# Mohammad Ahmer Malick: Portfolio

My personal site as a full-stack software engineer, showing my services, projects, experience, and skills. It is a static site built with Astro and self-hosted with Docker and Caddy.

**Live site: [www.mohammadahmermalick.com](https://www.mohammadahmermalick.com)**

![Desktop homepage with the headline, an engineering highlights card, and a list of technologies](docs/homepage.png)

## Tech stack

| Choice                                                                | Why                                                                                 |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [Astro 7](https://astro.build)                                        | Builds plain HTML pages and sends JavaScript only where a component needs it        |
| TypeScript                                                            | Type-checked content and component props in the editor, using Astro's strict config |
| [Tailwind CSS 4](https://tailwindcss.com)                             | Styles sit next to the markup, with shared design tokens in one file                |
| [Embla Carousel](https://www.embla-carousel.com)                      | Small carousel library that works without a UI framework                            |
| [Biome](https://biomejs.dev)                                          | One tool for linting and formatting                                                 |
| [Docker](https://www.docker.com) and [Caddy](https://caddyserver.com) | Repeatable builds, a simple file server, and automatic HTTPS                        |

## Highlights

- **Static output:** every page is built ahead of time. The final Docker image contains Caddy and the built files, with no Node.js.
- **Images:** project images are served as AVIF with a WebP fallback, in several sizes for different screens.
- **Fonts:** Roboto is self-hosted and preloaded, with a size-matched fallback to limit layout shift.
- **SEO:** canonical URLs, Open Graph and Twitter tags, JSON-LD structured data, a generated sitemap, and `robots.txt`. The 404 page is `noindex`.
- **Accessibility:** skip-to-content link, labelled navigation and icon buttons, visible keyboard focus styles, and main buttons at least 44px high.
- **Caching:** files with a content hash in their name are cached for a year. Pages are revalidated on every visit, so updates show up right away.
- **Compression and headers:** responses use Zstandard or gzip, and the server sets basic security headers, including HSTS.

## Hosting

The site runs on a VPS with Docker. Only the shared proxy is open to the internet.

```mermaid
flowchart LR
    A["Browser"] -->|HTTPS| B["Shared Caddy proxy"]
    B -->|HTTP, private Docker network| C["Portfolio container<br/>Caddy serving static files"]
```

The proxy is separate from the portfolio so that one server can host more projects. Each new project gets its own container and a subdomain in the proxy config, and the portfolio container stays unchanged.

## Run it locally

You need [Node.js](https://nodejs.org) 22.23.4 or newer and [pnpm](https://pnpm.io) 11 (the exact version is in `package.json`).

```bash
git clone https://github.com/MohammadAhmerMalick/portfolio.git
cd portfolio
pnpm install
pnpm dev
```

Then open http://localhost:4321.

| Command        | What it does                                                  |
| -------------- | ------------------------------------------------------------- |
| `pnpm dev`     | Starts the dev server, also reachable from your local network |
| `pnpm build`   | Builds the production site into `dist/`                       |
| `pnpm preview` | Serves the production build locally                           |

## Deployment

Updates are deployed by running one script on the server. It pulls the latest code, builds a new Docker image, and replaces the container. The old version keeps serving during the build, and a failed build leaves the live site untouched.

Setup steps and troubleshooting are in [deploy/README.md](deploy/README.md).

## Project structure

```text
├── deploy/            Proxy and site Caddy configs, redeploy script, guide
├── docs/              README screenshot
├── public/            Favicons, social image, and resume
├── src/
│   ├── assets/        Project images, optimized at build time
│   ├── components/    Layout, page sections, and UI components
│   ├── lib/           Site copy, SEO defaults, and technology list
│   ├── pages/         Routes: home, projects, 404, and robots.txt
│   └── styles/        Global styles and design tokens
├── astro.config.mjs   Astro, sitemap, and icon setup
├── compose.yaml       Portfolio container
└── Dockerfile         Two-stage build: Node.js, then Caddy
```

## Contact

- Website: [www.mohammadahmermalick.com](https://www.mohammadahmermalick.com)
- LinkedIn: [mohammadahmermalick](https://www.linkedin.com/in/mohammadahmermalick)
- GitHub: [MohammadAhmerMalick](https://github.com/MohammadAhmerMalick)
- Email: [mohammadahmermalick@gmail.com](mailto:mohammadahmermalick@gmail.com)
