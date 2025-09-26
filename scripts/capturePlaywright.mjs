#!/usr/bin/env node
/**
 * Playwright capture script (ES module)
 * Usage:
 *   node capturePlaywright.mjs --url=http://localhost:3000/example --out=./captures --sizes=1024x768,1920x1080 --pdf
 *
 * Notes:
 * - Install Playwright locally: `npm install -D playwright`
 * - Then install browsers: `npx playwright install --with-deps` (or `npx playwright install chromium`)
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

function parseArgs() {
  const args = {}
  for (const arg of process.argv.slice(2)) {
    const [k, v] = arg.split('=')
    if (k.startsWith('--')) {
      const key = k.slice(2)
      args[key] = v === undefined ? true : v
    }
  }
  return args
}

async function capture({ url, out, sizes = ['1280x720'], makePdf = false }) {
  const { chromium } = await import('playwright')
  const browser = await chromium.launch({ headless: true })
  const context = await browser.newContext()
  const page = await context.newPage()

  for (const s of sizes) {
    const [w, h] = s.split('x').map(Number)
    await page.setViewportSize({ width: w, height: h })
    await page.goto(url, { waitUntil: 'networkidle' })
    const file = path.join(out, `screenshot_${w}x${h}.png`)
    await page.screenshot({ path: file, fullPage: true })
    console.log('Wrote', file)
  }

  if (makePdf) {
    const pdfPath = path.join(out, 'page.pdf')
    // Playwright supports page.pdf() on Chromium
    await page.pdf({ path: pdfPath, format: 'A4' })
    console.log('Wrote', pdfPath)
  }

  await browser.close()
}

async function main() {
  const args = parseArgs()
  const url = args.url || 'http://localhost:3000/example'
  const out = args.out || './captures'
  const sizes = (args.sizes || args.size || '1280x720').split(',')
  const pdf = args.pdf === true || args.pdf === 'true'

  const outPath = path.resolve(process.cwd(), out)
  if (!fs.existsSync(outPath)) fs.mkdirSync(outPath, { recursive: true })

  await capture({ url, out: outPath, sizes, makePdf: pdf })
}

if (process.argv[1].endsWith('capturePlaywright.mjs')) {
  main().catch((e) => { console.error(e); process.exit(1) })
}
