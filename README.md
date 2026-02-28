# IndustryBroker Prototype

Premium B2B React prototype for IndustryBroker (asset routing and platform comparison).

## Local development

1) Install dependencies:

   npm install

2) Start dev server:

   npm run dev

## Build

npm run build

The build output is in `dist`.

## Deploy to Netlify

This repo includes a Netlify config file at `netlify.toml`.

Steps:

1) Push this repository to GitHub.
2) In Netlify: New site from Git -> select the repo.
3) Build command: `npm run build`
4) Publish directory: `dist`

SPA routing is handled via a redirect rule in `netlify.toml`.

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS
- React Router
- Framer Motion (subtle animations)
