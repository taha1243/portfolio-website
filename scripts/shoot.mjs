// Dev-only: full-page screenshots at desktop/mobile widths.
// Usage: node scripts/shoot.mjs <width> <height> <outfile> [viewport]
//   pass "viewport" as 4th arg to capture only the viewport (e.g. og:image)
import puppeteer from 'puppeteer-core'

const [width, height, out] = [Number(process.argv[2]), Number(process.argv[3]), process.argv[4]]
const fullPage = process.argv[5] !== 'viewport'
const edgePaths = [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
]
const { existsSync } = await import('node:fs')
const executablePath = edgePaths.find((p) => existsSync(p))

const browser = await puppeteer.launch({ executablePath, headless: 'new' })
const page = await browser.newPage()
await page.setViewport({ width, height })
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 1500))
await page.screenshot({ path: out, fullPage })
console.log('saved', out)
await browser.close()
