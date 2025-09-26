import { NextApiRequest, NextApiResponse } from 'next'
import { tmpdir } from 'os'
import path from 'path'
import fs from 'fs'
import archiver from 'archiver'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { url = 'http://localhost:3000/example', sizes = '1280x720,1920x1080', pdf = 'true' } = req.query

  const outDir = fs.mkdtempSync(path.join(tmpdir(), 'deck-capture-'))

  try {
    // Dynamically import playwright so the API can still load when devDependency is missing
    const { chromium } = await import('playwright')
    const browser = await chromium.launch()
    const context = await browser.newContext()
    const page = await context.newPage()

    const sizeList = String(sizes).split(',')
    for (const s of sizeList) {
      const [w, h] = s.split('x').map(Number)
      if (!w || !h) continue
      await page.setViewportSize({ width: w, height: h })
      await page.goto(String(url), { waitUntil: 'networkidle' })
      const file = path.join(outDir, `screenshot_${w}x${h}.png`)
      await page.screenshot({ path: file, fullPage: true })
    }

    if (pdf === 'true' || pdf === '1') {
      const pdfPath = path.join(outDir, 'page.pdf')
      await page.pdf({ path: pdfPath, format: 'A4' })
    }

    await browser.close()

    // Create zip archive and stream to response
    res.setHeader('Content-Type', 'application/zip')
    res.setHeader('Content-Disposition', 'attachment; filename=deck-captures.zip')
    const archive = archiver('zip')
    archive.pipe(res as any)
    archive.directory(outDir, false)
    await archive.finalize()
  } catch (err: any) {
    console.error('Capture API error:', err)
    res.status(500).json({ error: String(err?.message || err) })
  } finally {
    // schedule cleanup
    setTimeout(() => {
      try { fs.rmSync(outDir, { recursive: true }) } catch (e) { /* ignore */ }
    }, 30_000)
  }
}
