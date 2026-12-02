# Project SaBai public website

A frontend-only website built with React, TypeScript, Vite, and plain CSS.

Content and visual direction come from the two supplied Project Sa’Bai PDFs.
See [the design and content handover](docs/DESIGN.md) for every design decision,
the exact files to edit, source notes, and assets still needed (including the
donation QR, videos, and original brand artwork).

## Tech stack

- **React**: reusable components so teammates can work on different sections.
- **TypeScript**: checks types and catches mistakes during development.
- **Vite**: runs the local development server and builds the static website.
- **Plain CSS**: controls the layout, colors, typography, and responsive styling.

### Fonts

Headings and the wordmark use **DM Serif Display**, the free alternative selected
for the supplied Briston reference, with Georgia and Times New Roman as fallbacks.
The top bar, including its tagline and navigation, also uses DM Serif Display.
Body copy, photo captions, and badge labels use Helvetica with Helvetica Neue
and Arial as system fallbacks.
Regular and italic font files are hosted with the site;
no Google Fonts requests or API keys are needed.

DM Serif Display is distributed under the SIL Open Font License 1.1. Keep the
copyright notice and [included licence](src/assets/fonts/dm-serif-display/OFL.txt)
with the font files. The unmodified files come from the
[official Google Fonts repository](https://github.com/google/fonts/tree/7efaaeb60f72588557a6605b48311611937304ba/ofl/dmserifdisplay).

The website includes the project story, programmes, communities, sustainability
plan, initiatives, team, sponsorships, contacts, and executive summary link.
The website is published on GitHub Pages at
https://nus-project-sabai.github.io/public-website-med/.

## Start locally

1. Clone this public repository to work locally. To push branches, ask an
   organization owner or repository admin for collaborator access.
2. Install Git and Node.js 22.23.5, which includes npm.
3. Clone the repository and enter the project folder:

```sh
git clone https://github.com/NUS-Project-SaBai/public-website-med.git
cd public-website-med
```

If you use nvm, run `nvm install` followed by `nvm use` inside the project folder
to select the Node.js version in `.nvmrc`.

Install dependencies and start the development server:

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal. Saving a source file updates the preview.
Keep the terminal running while you work; press `Ctrl+C` to stop the server.
For later sessions, open a terminal in the project folder and run `npm run dev`.

## Where to work

- `src/App.tsx`: assembles the page sections in order.
- `src/components/`: one component per main section, plus shared artwork.
- `src/content/site.ts`: editable copy, statistics, links, contacts, and media settings.
- `src/content/donation.ts`: QR validity and expiry checks.
- `src/App.css`: section styling and responsive layouts, with labelled sections.
- `src/index.css`: shared styles, fonts, and colors.
- `public/images/`: supplied project photos and the sponsor logo strip.
- `public/`: static files served directly, such as the favicon.
- `index.html`: the browser title and page metadata.
- `docs/DESIGN.md`: design decisions, editing guide, and content questions to resolve.
- `tests/donation.test.ts`: checks for donation QR expiry and incomplete details.

Divide work by component in `src/components/`. Shared fonts, colors, and spacing
are defined in `src/index.css` and `src/App.css`; coordinate changes to those
files and the shared copy file with your teammates.

## Team workflow

Before starting a new piece of work:

```sh
git switch main
git pull --ff-only
git switch -c feat/your-feature
```

Make changes, run the checks below, commit, and push your branch:

```sh
npm test
npm run lint
npm run build
git add src
git commit -m "Add your feature"
git push -u origin HEAD
```

Stage any other files you intentionally changed too. On GitHub:

1. Open the repository and choose **Compare & pull request** for your pushed branch.
2. Set `main` as the base branch and briefly describe your changes. Include
   screenshots for visual changes when useful.
3. Ask a teammate to review the changes and merge the pull request after review.

Use a separate branch for each task and share changes through pull requests.
Coordinate before editing shared styles or `src/App.tsx` to reduce merge conflicts.
After your pull request is merged, switch back to `main` and pull the latest
changes before creating your next branch.

Commit `package-lock.json` whenever dependencies change. Teammates should use
`npm ci` after pulling dependency updates.

## Build and share

```sh
npm run build
npm run preview
```

The production website is generated in `dist/`. Upload that folder to a static
host, or connect this repository to a host using `npm run build` as the build
command and `dist` as the output directory.

### GitHub Pages publishing

`.github/workflows/pages.yml` checks pull requests and deploys every push to
`main` after tests, lint, and build pass. You can also run it manually from the
Actions tab. In repository Settings → Pages, the publishing source must be
**GitHub Actions**. Only `dist/` is uploaded as the website.

`vite.config.ts` sets the base path to `/public-website-med/`. Local development
and preview URLs use this prefix too. Components use `publicAsset()` from
`src/content/assets.ts` for media paths configured in `site.ts`, including future
videos and donation QR images. Keep those content paths as `/images/...` or
`/videos/...`; external HTTPS media URLs are also supported. Vite handles the
favicon and bundled CSS/JavaScript paths. If the repository is renamed or a
custom domain is added, update the Vite base path accordingly.

The repository and website are public. Never commit credentials or put secrets
in `VITE_*` variables: those values become readable in the browser build.
Environment files are ignored by Git; this site needs no environment variables.
Keep private documents out of `public/`, because its files are published as-is.
No backend, database, or API keys are needed.
