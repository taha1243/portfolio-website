// Dev-only: turn public/taha_logo.jpg (navy TM monogram on white) into
// site-ready assets:
//   public/favicon.png            — monogram, original colors, transparent bg
//   src/assets/logo-mark-dark.png — monogram recolored for dark backgrounds
//                                   (navy → ink, light blue kept)
// Pixel work happens in a headless-browser canvas via puppeteer-core.
import puppeteer from 'puppeteer-core'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'

const edge = [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find(existsSync)

const jpg = readFileSync('public/taha_logo.jpg').toString('base64')

const browser = await puppeteer.launch({ executablePath: edge, headless: 'new' })
const page = await browser.newPage()

const result = await page.evaluate(async (b64) => {
    const img = new Image()
    img.src = 'data:image/jpeg;base64,' + b64
    await img.decode()

    const w = img.width
    const h = img.height
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0)
    const src = ctx.getImageData(0, 0, w, h)
    const d = src.data

    // Pass 1: white → transparent, find the monogram bounding box
    // (top ~60% of the image; the wordmark below is dropped).
    const yLimit = Math.floor(h * 0.6)
    let minX = w, maxX = 0, minY = h, maxY = 0
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4
            const r = d[i], g = d[i + 1], b = d[i + 2]
            const whiteness = Math.min(r, g, b)
            // distance from white drives alpha; soft edge
            const alpha = Math.max(0, Math.min(255, (245 - whiteness) * 3))
            d[i + 3] = alpha
            if (alpha > 40 && y < yLimit) {
                if (x < minX) minX = x
                if (x > maxX) maxX = x
                if (y < minY) minY = y
                if (y > maxY) maxY = y
            }
        }
    }

    const pad = 12
    minX = Math.max(0, minX - pad)
    minY = Math.max(0, minY - pad)
    maxX = Math.min(w - 1, maxX + pad)
    maxY = Math.min(yLimit - 1, maxY + pad)
    const cw = maxX - minX + 1
    const ch = maxY - minY + 1

    ctx.putImageData(src, 0, 0)

    const crop = document.createElement('canvas')
    crop.width = cw
    crop.height = ch
    crop.getContext('2d').drawImage(canvas, minX, minY, cw, ch, 0, 0, cw, ch)
    const original = crop.toDataURL('image/png')

    // Pass 2: dark-background variant — navy → ink, keep the light blue.
    const cctx = crop.getContext('2d')
    const cdata = cctx.getImageData(0, 0, cw, ch)
    const cd = cdata.data
    for (let i = 0; i < cd.length; i += 4) {
        if (cd[i + 3] === 0) continue
        const r = cd[i], g = cd[i + 1], b = cd[i + 2]
        const lum = 0.299 * r + 0.587 * g + 0.114 * b
        // navy: dark and blue-leaning → blend toward ink (#e6e6f2)
        const t = Math.max(0, Math.min(1, (140 - lum) / 60))
        cd[i] = r + (230 - r) * t
        cd[i + 1] = g + (230 - g) * t
        cd[i + 2] = b + (242 - b) * t
    }
    cctx.putImageData(cdata, 0, 0)
    const dark = crop.toDataURL('image/png')

    return { original, dark, cw, ch }
}, jpg)

const save = (dataUrl, path) =>
    writeFileSync(path, Buffer.from(dataUrl.split(',')[1], 'base64'))

save(result.original, 'public/favicon.png')
save(result.dark, 'src/assets/logo-mark-dark.png')
console.log(`monogram ${result.cw}x${result.ch} → public/favicon.png, src/assets/logo-mark-dark.png`)
await browser.close()
