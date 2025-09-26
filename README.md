# Deck Creator

Minimal Next.js + TypeScript + Tailwind scaffold for composing Reveal.js presentations from React components.

Getting started:

1. cd deck_creator
2. npm install
3. npm run dev

Available pages:
- /editor - simple editor and preview
- /example - example reveal.js deck

Notes and tips:
- This scaffold is minimal and uses Reveal.js for slide rendering. Install dependencies in `deck_creator` (or use a monorepo-aware package manager).
- Tailwind is configured; run the Next dev server to have CSS applied.
- To export slides to a standalone HTML, see `scripts/exportDeck.ts` which demonstrates generating a `deck.html` using Reveal.js CDN.
To capture images and export PDF from a running page (example/editor), there's a Puppeteer helper script.

Capture script (requires Puppeteer):

1. Install Puppeteer and minimist inside `deck_creator`:

```bash
cd deck_creator
# npm install puppeteer minimist
```

2. Run the capture script (make sure your dev server is running at http://localhost:3000):

```bash
node scripts/captureSlides.js --url http://localhost:3000/example --out ./captures --sizes "1024x768,1920x1080" --pdf
```

This will create PNG screenshots at the specified sizes and a PDF (`page.pdf`) in the `./captures` folder.

Note: Puppeteer downloads a Chromium binary on install which may take time and disk space.

Playwright alternative:

1. Install Playwright in `deck_creator`:

```bash
cd deck_creator
# npm install -D playwright
# npx playwright install --with-deps
```

2. Run the Playwright capture script:

```bash
node scripts/capturePlaywright.mjs --url=http://localhost:3000/example --out ./captures --sizes=1024x768,1920x1080 --pdf=true
```

Playwright will capture screenshots and produce a `page.pdf` (Chromium required).


