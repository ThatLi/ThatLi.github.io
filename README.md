# That Li · Portfolio

A single-page React, TypeScript, and Vite portfolio. Ordinary CSS, semantic HTML, and no router or backend. Content is based on the supplied CV, with project repositories and images supplied or requested by the owner.

## Local development and production preview

Use Node.js 22.17+ (Node 24 recommended) and npm.

```sh
npm ci
npm run dev
```

To check and preview the production build:

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

Open the address printed by Vite, normally http://127.0.0.1:4173. Stop it with Ctrl+C. Check phone and desktop widths; Tab through navigation, use the skip link, and open/download the CV. Email and phone links open the visitor's configured apps.

For layout changes, also check 200% text sizing at 320, 390, 768, 1024, and 1440px. Navigation must wrap without losing links, and visual order must match keyboard order. Credential thumbnails keep their full-size image links; keyboard navigation uses immediate scrolling.

## Update content or the CV

- Edit `src/data/portfolio.ts` for text, contact destinations, dates, education, skills, awards, and projects. This typed file is independent of the layout. Empty section arrays hide their section and navigation link. Remove unavailable contacts instead of leaving placeholder links.
- Put verified project URLs in the optional `url` field; projects without URLs remain readable articles.
- Optional project `video` metadata embeds a YouTube demo after the project's photos, with a responsive player and caption. The beans&beats demo (`NWzN4y9Nonw`) comes from its repository README.
- The beans&beats Queue entry combines the owner's account of planning, team coordination, and primarily Codex-built development with the repository's [project overview](https://github.com/bnb-qms/beans-beats-qms/blob/main/docs/overview.md), [technical summary](https://github.com/bnb-qms/beans-beats-qms/blob/main/docs/tech-summary.md), and ThatLi's contributions to [guest tracking](https://github.com/bnb-qms/beans-beats-qms/pull/33), [staff access](https://github.com/bnb-qms/beans-beats-qms/pull/34), and [interface consistency](https://github.com/bnb-qms/beans-beats-qms/pull/71). The period follows the documented development timeline; no event-day usage or impact figures are claimed. The supplied Google Drive folder was inaccessible during this update and was not used as evidence.
- Store images in `public/images/` and update their file, alt text, caption, dimensions, and source credits in the data file. Images open at full size and load lazily; no gallery dependency is needed.
- Source Academy's `diagrams` array contains its improvement comparisons. Their previews live in `public/images/`, with the unchanged original PDFs in `public/diagrams/` linked from each caption.
- Source Academy leads with its award, platform overview, personal contributions, team photo, embedded [project demo](https://www.youtube.com/watch?v=kKRA6_Xpvvk), and repository. Its supplementary `showcase` entry groups CSE Environment Diagrams, comparison diagrams, and the [28th STePs competition entry](https://uvents.nus.edu.sg/event/28th-steps/module/CP3108/project/3) in an expandable project highlight. The team overview and the owner's contributions remain distinct.
- Award credentials and scholarship evidence are also in the data file. The STePs award links to the supplied NUS credential from both the project header and the awards section. The scholarship entry displays the owner's already-redacted letter with full-size viewing.
- Replace `public/That-Li-CV.pdf` to update the PDF without changing links. If renaming it, update `cv.file` in the data file and the no-JavaScript fallback in `index.html`.
- The page title and description use the data file. The initial HTML title, favicon, and theme colour are in `index.html` and `public/favicon.svg`.
- Review the website and downloadable CV together before publishing: both contain the contact details supplied in the CV.

## GitHub Pages deployment

The target repository is **ThatLi/ThatLi.github.io**. Its public address will be **https://thatli.github.io/**. Vite's `base: '/'` is correct for this account-site repository; the CV uses `import.meta.env.BASE_URL` so it follows that base.

After explicitly deciding to publish:

1. In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
2. Push the reviewed files to `main`. `.github/workflows/deploy.yml` installs the lockfile dependencies, checks types and lint, runs the content self-check, builds, and deploys `dist`.
3. Check the Actions run and resulting site, including the CV link. The workflow can also be started manually from Actions.

Pushing to `main` will publish automatically once Pages is configured. No push or publication is performed as part of local setup. A GitHub-hosted run is required to verify deployment permissions and repository Pages settings.

If moving to a project repository instead, change `base` to `'/repository-name/'` in `vite.config.ts` and update the target address here. See the [official Vite Pages deployment guide](https://vite.dev/guide/static-deploy).

## Future redesign from Figma

Provide accessible Figma frame links for desktop and phone, and specify which parts of the current content should change. Ask to implement those frames while keeping the typed content in `src/data/portfolio.ts`.

`src/App.tsx` contains the small set of page components; `src/styles.css` defines shared colours, font families, text sizes, spacing, and corner radii in `:root`. Update those tokens and component styles to match new frames. Layouts use document flow, Flexbox, and Grid. The geometric illustration is decorative CSS; no Figma integration or design-system framework is required.

System fonts keep the site self-contained, with no external font requests.

## Image sources

Images are served locally. Photos and diagrams use WebP; the scholarship letter keeps the owner's original PNG unchanged. The original aspect ratios are preserved. Credits appear beside the images; retain them when redesigning.

- `nus-campus.webp`: [University Hall by Sengkang](https://commons.wikimedia.org/wiki/File:NUS,_University_Hall,_Nov_06.JPG), November 2006. Wikimedia Commons records unrestricted reuse permission.
- `nus-computing.webp`: [COM1 by Soccorpcomm](https://commons.wikimedia.org/wiki/File:NUS_School_of_Computing.JPG), 2003, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). This resized WebP remains under the same license; this applies to the photograph, not the rest of the site.
- `source-academy-team.jpg`: the owner's supplied CP3108 team photo at the project showcase, copied unchanged. It replaces the displayed repository artwork. The unused `source-academy.webp` artwork and its `source-academy-LICENSE.txt` remain together in the image directory.
- `source-academy-central-alignment.webp` and `source-academy-overlap.webp`: lossless page previews of the owner's supplied diagrams. The original PDFs are preserved in `public/diagrams/` for detailed viewing.
- `tuteedex-ui.webp`: [UI screenshot](https://github.com/AY2627S1-CS2103T-F13-2/tp/blob/master/docs/images/Ui.png) from the TuteeDex repository. `tuteedex-design.webp` is the owner's supplied design-board screenshot.
- `mr-krabs-event.webp`: the owner's supplied Agnes OpenClaw hackathon group photo. Upstream OpenClaw showcase images are not used to represent Mr. Krabs.
- `beans-beats-team.jpg`: the owner's supplied screenshot of the pickup scanner with the team visible in its camera preview, copied unchanged.
- `outlook-triage-telegram-brief.png`: the owner's supplied Telegram daily brief screenshot, copied unchanged and displayed as a supplementary image for Outlook–SoCLaaS Triage.
- `nus-asean-scholarship.png`: the owner's supplied scholarship offer letter, including its existing redactions. It is copied unchanged.
- `steps-platinum-certificate.png`: the owner's supplied Platinum award certificate preview, copied unchanged. The separate NUS credential link remains available for verification.
- `nus-product-club-logo.png` and `nus-game-development-group-logo.png`: the owner's supplied club logos, copied unchanged and displayed beside the respective organization names. Their metadata is in the `community` entries of the data file.
