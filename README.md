# Español / Faster

Next.js App Router + TypeScript. Five Spanish learning methods, flashcards, browser speech synthesis, and a locally saved daily checklist.

## Local development

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

Run `npm run build`. The static site is generated in `out/`. Deploy that directory to Cloudflare Pages (build command `npm run build`, output directory `out`) or another static host. No API keys or backend are needed. For Vercel, use the Next.js preset.

Audio uses browser speech synthesis; availability and pronunciation vary by device. Checklist data is local to the browser and resets on a new day when the page is loaded. No claim of guaranteed fluency or universal speed ranking is made.

## Design

Mexican-inspired editorial palette, CSS Talavera-style motifs, papel picado and agave illustration. Pronunciation requests es-MX; installed browser voices determine availability.
