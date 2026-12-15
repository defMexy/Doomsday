# Doomsday — Character Codex

Fan-made school project: a character codex for *Avengers: Doomsday*. A start screen, then a list of all 35 champions; choose one to read their dossier: allegiance and team, actor, tagline, bio, where the MCU left them, power stats, abilities and a quote.

Deliberately plain: no animation, the device's standard font, the Doomsday colours (green-black, brass, eldritch green).

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `src/index.css`)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build
npm run lint
```

## Structure

| Path | What |
|---|---|
| `src/App.tsx` | start screen, champion list and dossier |
| `src/data/characters.ts` | the 35 champions (texts written for this site) |
| `src/data/teams.ts`, `src/data/types.ts` | team/side labels, shared types |
| `src/ui/SideMark.tsx` | hero / antihero / villain shield |
| `src/index.css` | colour tokens, base styles, no-motion rule |

## Deploy (Vercel)

Import the GitHub repo in Vercel; it detects Vite automatically.

## Disclaimer

Fan-made, non-commercial school project. Characters and *Avengers: Doomsday* © Marvel / Disney. Not affiliated with or endorsed by Marvel. Quotes marked "Fan-written" were written for this site.
