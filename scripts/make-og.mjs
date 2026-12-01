/**
 * Social preview image (public/og.jpg, 1200×630): a real capture of the
 * hero in a visible Edge window, with the nav and gauge hidden.
 * Run against a running preview:  node scripts/make-og.mjs [url]
 * Must live inside the project folder so `playwright` resolves.
 */
import { chromium } from 'playwright'

const url = process.argv[2] ?? 'http://localhost:4321'
const browser = await chromium.launch({ headless: false, channel: process.env.PW_CHANNEL || 'msedge' })
// bypassCSP: the site's CSP (rightly) blocks the style tag injected below.
const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, bypassCSP: true })
const page = await ctx.newPage()
await page.goto(url, { waitUntil: 'networkidle' })
await page.addStyleTag({ content: '[data-nav], [data-gauge], .hint, .caption, .grain, .actions { display: none !important; } html { scrollbar-width: none; }' })
await page.mouse.move(1200 * 0.75, 630 * 0.45, { steps: 12 })
await page.waitForTimeout(3500)
await page.screenshot({ path: 'public/og.jpg', type: 'jpeg', quality: 86 })
await browser.close()
console.log('wrote public/og.jpg')
