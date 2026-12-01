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

The website includes the project story, programmes, communities, sustainability
plan, initiatives, team, sponsorships, contacts, and executive summary link.
Live website hosting has not been configured yet.

## Start locally

1. Ask an organization owner or repository admin for access to this private
   repository and accept the GitHub invitation.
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
command and `dist` as the output directory. Hosting has not been configured yet.
No backend, database, or API keys are needed.
