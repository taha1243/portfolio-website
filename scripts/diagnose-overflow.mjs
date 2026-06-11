// Dev-only: find elements wider than the viewport at a given width.
// Usage: node scripts/diagnose-overflow.mjs [width]
import puppeteer from 'puppeteer-core'

const width = Number(process.argv[2] ?? 390)
const edgePaths = [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
]
const { existsSync } = await import('node:fs')
const executablePath = edgePaths.find((p) => existsSync(p))

const browser = await puppeteer.launch({ executablePath, headless: 'new' })
const page = await browser.newPage()
await page.setViewport({ width, height: 900 })
await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' })
await new Promise((r) => setTimeout(r, 1200))

const report = await page.evaluate((vw) => {
    const out = {
        viewport: vw,
        docScrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        offenders: [],
    }
    for (const el of document.querySelectorAll('*')) {
        const r = el.getBoundingClientRect()
        if (r.right > vw + 1 && r.width > 0) {
            out.offenders.push({
                tag: el.tagName.toLowerCase(),
                cls: (el.className?.baseVal ?? el.className ?? '').toString().slice(0, 90),
                left: Math.round(r.left),
                right: Math.round(r.right),
                width: Math.round(r.width),
                text: (el.textContent || '').trim().slice(0, 40),
            })
        }
    }
    return out
}, width)

console.log(JSON.stringify(report, null, 2))
await browser.close()
