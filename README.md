# Maelstrom Robotics website

Astro static site. Pages: Home, Team, Robot (Season 1), Build Log (+ posts), Sponsors, Join, 404.

## Run it
```
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## Deploy on Vercel
Code: https://github.com/maelstrom-robotics/website (org: github.com/maelstrom-robotics).
Live: https://maelstrom-robotics.vercel.app (project `maelstrom-robotics`, team `arynku-projects`, first deployed 2026-11-04). Redeploy from this folder with `npx vercel deploy --prod --scope arynku-projects`.

New Project → import the repo → Framework preset **Astro**, Root directory `site/` (if the repo holds more), Build `npm run build`, Output `dist`. `vercel.json` adds security headers (strict CSP, no framing, nosniff, HSTS). No environment variables.

## Before going live
- `src/data/site.ts`: set `contactEmail` (adds email buttons on Sponsors, Join and the footer) and `instagram` once the account exists.
- `astro.config.mjs`: `site` is the vercel.app URL; change it if you add a custom domain.
- Team agrees to "What you get" for sponsors (logo on robot and display, tech-doc thanks).

## Editing
- All copy lists (crews, missions, roadmap, sponsor lists): `src/data/site.ts`.
- Photos: `public/photos/surface.webp`, `seagrass.webp` and `pool.webp` are AI-generated generic underwater scenes (gemini-image; no robots or people). Swap in real team photos via `photos` in `src/data/site.ts`: a team photo replaces the home hero, an ROV photo replaces the seagrass panel.
- Build log: add a markdown file to `src/content/log/` with `title`, `date`, `summary`. Newest three show on Home.
- Look: `src/styles/global.css`, colors taken from the official logo. Ground `#0c0811`, accent glow `#ff6b55` (buttons, links), violet `--tint #4a2c63` that photos are blended into. Display Saira (wide caps), body Vend Sans, both self-hosted.
- Logo: Aaryav's official logo (announced 2026-11-25). Source copy in `../logo/official/`; site sizes `public/logo-mark-96.png`, `-192.png`, `-384.webp`; favicon `public/favicon-32.png`, `apple-touch-icon.png`. Swap in a full-size original if one turns up and rerun the resize.
- No member names or meeting details on the public site.
