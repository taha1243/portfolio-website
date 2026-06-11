import puppeteer from "puppeteer-core"
const { existsSync } = await import("node:fs")
const edge = ["C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe","C:/Program Files/Microsoft/Edge/Application/msedge.exe"].find(existsSync)
const browser = await puppeteer.launch({ executablePath: edge, headless: "new" })
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 900 })
await page.goto("http://localhost:4173/", { waitUntil: "networkidle0" })
await new Promise(r => setTimeout(r, 1200))
await page.click("#projects article")
await new Promise(r => setTimeout(r, 600))
const open = await page.evaluate(() => {
  const d = document.querySelector("dialog")
  return { open: d?.open ?? false, focusInDialog: d?.contains(document.activeElement) ?? false }
})
console.log(JSON.stringify(open))
await page.screenshot({ path: process.env.TEMP + "/pf2_modal.png" })
await browser.close()
