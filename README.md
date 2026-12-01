# Project SaBai public website

A frontend-only website built with React, TypeScript, Vite, and plain CSS.

## Start locally

Install Node.js 22.23.5 (or use `nvm install` followed by `nvm use`), then run:

```sh
git clone https://github.com/NUS-Project-SaBai/public-website-med.git
cd public-website-med
npm ci
npm run dev
```

Open the local URL printed in the terminal. Saving a source file updates the preview.

## Where to work

- `src/App.tsx`: the starting page; replace the Vite demo with the website.
- `src/App.css`: page styling.
- `src/index.css`: shared styles, fonts, and colors.
- `src/assets/`: images imported by components.
- `public/`: static files served directly, such as the favicon.
- `index.html`: the browser title and page metadata.

As the site grows, put reusable pieces in `src/components/` and page sections in
`src/sections/`. Agree on shared fonts, colors, and spacing before splitting up
the sections between teammates.

## Team workflow

Before starting a new piece of work:

```sh
git switch main
git pull --ff-only
git switch -c feat/your-feature
```

Make changes, run the checks below, commit, and push your branch:

```sh
npm run lint
npm run build
git add src
git commit -m "Add your feature"
git push -u origin HEAD
```

Stage any other files you intentionally changed too. Open a pull request on
GitHub and have a teammate review it before merging. Use a separate branch for
each task and coordinate before editing shared styles or `src/App.tsx`.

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
