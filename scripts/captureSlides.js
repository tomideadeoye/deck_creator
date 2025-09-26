#!/usr/bin/env node
// Capture screenshots and PDF from a running Next.js page
// Usage: node captureSlides.js --url http://localhost:3000/example --out outdir --sizes "1024x768,1920x1080" --pdf

const fs = require('fs')
const path = require('path')
const puppeteer = require('puppeteer')

async function capture({ url, out, sizes = ['1280x720'], makePdf = false }) {
  const browser = await puppeteer.launch({ args: ['--no-sandbox'] })
  const page = await browser.newPage()

  for (const s of sizes) {
    const [w, h] = s.split('x').map(Number)
    await page.setViewport({ width: w, height: h })
    await page.goto(url, { waitUntil: 'networkidle2' })
    const file = path.join(out, `screenshot_${w}x${h}.png`)
    await page.screenshot({ path: file, fullPage: true })
    console.log('Wrote', file)
  }

  if (makePdf) {
    const pdfPath = path.join(out, 'page.pdf')
    await page.pdf({ path: pdfPath, format: 'A4' })
    console.log('Wrote', pdfPath)
  }

  await browser.close()
}

function parseArgs() {
  const argv = require('minimist')(process.argv.slice(2))
  return {
    url: argv.url || argv.u || 'http://localhost:3000/example',
    out: argv.out || argv.o || path.resolve(process.cwd(), 'deck_out'),
    sizes: (argv.sizes || argv.s || '1280x720').split(','),
    pdf: argv.pdf || argv.p || false,
  }
}

async function main() {
  const args = parseArgs()
  if (!fs.existsSync(args.out)) fs.mkdirSync(args.out, { recursive: true })
  await capture({ url: args.url, out: args.out, sizes: args.sizes, makePdf: args.pdf })
}

if (require.main === module) main().catch(err => { console.error(err); process.exit(1) })
