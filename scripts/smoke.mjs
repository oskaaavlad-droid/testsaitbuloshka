/**
 * Smoke test: loads every route in headless Chromium, asserts the page actually
 * rendered and that the console stayed clean. Requires a running dev server.
 *
 *   node scripts/smoke.mjs            # expects http://localhost:4173 (npm run preview)
 *   BASE=http://localhost:5173 node scripts/smoke.mjs
 *
 * The browser is resolved from CHROME_PATH (falls back to Playwright's own
 * download); colours are disabled and no screenshots are taken, so this stays
 * fast and needs no GPU.
 */
import { chromium } from 'playwright'

const BASE = process.env.BASE ?? 'http://localhost:4173'
const ROUTES = [
  ['/', 'Тёплый хлеб'],
  ['/catalog', 'Весь ассортимент'],
  ['/product/sourdough', 'Хлеб на закваске'],
  ['/checkout', ''],
  ['/story', 'Три поколения'],
  ['/craft', ''],
  ['/reviews', ''],
  ['/contact', 'Тёпло'],
  ['/track', 'Где моя выпечка?'],
  ['/nope', 'не испекли'],
]

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
const page = await browser.newPage({ viewport: { width: 1280, height: 860 } })
await page.addInitScript(() => {
  try {
    sessionStorage.setItem('buloshka:intro-shown', '1')
  } catch {}
})

const problems = []
page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`))
page.on('console', (m) => {
  if (m.type() === 'error') problems.push(`console: ${m.text().slice(0, 160)}`)
})

for (const [route, expect] of ROUTES) {
  await page.goto(BASE + route, { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  const state = await page.evaluate(() => ({
    h1: document.querySelector('h1')?.textContent?.trim() ?? '',
    main: !!document.querySelector('main'),
    broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).length,
  }))
  const ok = state.main && (!expect || state.h1.includes(expect)) && state.broken === 0
  console.log(`${ok ? '✓' : '✗'} ${route}  — ${state.h1.slice(0, 44) || '(нет h1)'}${state.broken ? ` · ${state.broken} битых фото` : ''}`)
  if (!ok) problems.push(`route ${route} did not render as expected`)
}

console.log(problems.length ? `\nпроблемы:\n${problems.join('\n')}` : '\nвсе страницы в порядке, консоль чистая')
await browser.close()
process.exit(problems.length ? 1 : 0)
