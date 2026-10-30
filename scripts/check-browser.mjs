// Local QA only. Install the optional tools documented in README first.
import { createRequire } from 'node:module'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
const require = createRequire(import.meta.url)
const { chromium } = require('../.tools/node_modules/@playwright/test')
const AxeBuilder =
  require('../.tools/node_modules/@axe-core/playwright').default
const directory = resolve(import.meta.dirname, '../.qa')
await mkdir(directory, { recursive: true })
const baseURL = process.env.QA_URL || 'http://127.0.0.1:5173'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const context = await browser.newContext({
  reducedMotion: 'reduce',
  permissions: ['clipboard-read', 'clipboard-write'],
})
const page = await context.newPage()
const errors = []
const failedRequests = []
const mediaRequests = []
page.on('pageerror', (error) => errors.push(error.message))
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('response', (response) => {
  if (response.status() >= 400)
    failedRequests.push(`${response.status()} ${response.url()}`)
})
page.on('request', (request) => {
  if (request.url().endsWith('.mp4')) mediaRequests.push(request.url())
})
const report = {
  viewports: [],
  images: [],
  videos: [],
  accessibility: [],
  checks: [],
}
try {
  await page.goto(baseURL, { waitUntil: 'networkidle' })
  assert.equal(await page.locator('h1').count(), 1)
  assert.equal(await page.locator('video').count(), 0)
  assert.equal(
    mediaRequests.length,
    0,
    'No video should download before opening a viewer',
  )
  assert.equal(await page.locator('a[href^="tel:"]').count(), 0)
  report.checks.push(
    'One h1; phone hidden; no initial video elements or MP4 requests',
  )

  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 1000 })
    await page.evaluate(async () => {
      for (const image of document.images) {
        image.loading = 'eager'
        await image.decode().catch(() => {})
      }
      await document.fonts.ready
    })
    const dimensions = await page.evaluate(() => ({
      viewport: innerWidth,
      body: document.body.scrollWidth,
      html: document.documentElement.scrollWidth,
    }))
    assert(
      dimensions.body <= width && dimensions.html <= width,
      `Overflow at ${width}: ${JSON.stringify(dimensions)}`,
    )
    assert.equal(
      await page
        .locator('img')
        .evaluateAll(
          (images) =>
            images.filter((image) => !image.complete || !image.naturalWidth)
              .length,
        ),
      0,
    )
    await page.screenshot({
      path: resolve(directory, `portfolio-${width}.png`),
      fullPage: true,
    })
    report.viewports.push({ width, ...dimensions, missingImages: 0 })
    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze()
    report.accessibility.push({
      width,
      violations: axe.violations.map(({ id, impact, nodes }) => ({
        id,
        impact,
        elements: nodes.map((node) => ({
          target: node.target,
          summary: node.failureSummary,
        })),
      })),
    })
  }

  await page.setViewportSize({ width: 360, height: 800 })
  const toggle = page.getByRole('button', { name: 'Open navigation' })
  await toggle.focus()
  await page.keyboard.press('Enter')
  assert.equal(
    await page
      .getByRole('button', { name: 'Close navigation' })
      .getAttribute('aria-expanded'),
    'true',
  )
  await page.keyboard.press('Escape')
  assert.equal(
    await toggle.evaluate((element) => element === document.activeElement),
    true,
  )
  await toggle.click()
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Projects', exact: true })
    .click()
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false')
  assert(page.url().endsWith('#projects'))
  const anchorTop = await page
    .locator('#projects')
    .evaluate((element) => element.getBoundingClientRect().top)
  assert(anchorTop >= 68 && anchorTop < 110, `Anchor top is ${anchorTop}`)
  report.checks.push(
    'Mobile navigation: keyboard Enter, Escape, restored focus, touch-sized links, click closes menu; sticky anchor offset',
  )

  const imageTriggers = page
    .locator('.media-preview')
    .filter({ hasNot: page.locator('.play-button') })
  for (let index = 0; index < (await imageTriggers.count()); index++) {
    const trigger = imageTriggers.nth(index)
    const name = await trigger.getAttribute('aria-label')
    await trigger.click()
    const dialog = page.getByRole('dialog')
    await dialog.waitFor({ state: 'visible' })
    assert.equal(
      await dialog
        .locator('img')
        .evaluate((image) => image.complete && image.naturalWidth > 0),
      true,
    )
    const close = dialog.getByRole('button', { name: 'Close viewer' })
    assert.equal(
      await close.evaluate((element) => element === document.activeElement),
      true,
    )
    for (let tab = 0; tab < 9; tab++) {
      await page.keyboard.press('Tab')
      assert.equal(
        await dialog.evaluate((element) =>
          element.contains(document.activeElement),
        ),
        true,
        'Dialog must contain keyboard focus',
      )
    }
    await dialog.getByRole('button', { name: 'View at full size' }).click()
    assert.equal(
      await dialog
        .getByRole('button', { name: 'Fit to view' })
        .getAttribute('aria-pressed'),
      'true',
    )
    await dialog.getByRole('button', { name: 'Fit to view' }).click()
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'detached' })
    assert.equal(
      await trigger.evaluate((element) => element === document.activeElement),
      true,
    )
    report.images.push({
      name,
      loaded: true,
      zoom: true,
      escape: true,
      focusRestored: true,
    })
  }

  const videoTriggers = page.locator('.video-preview')
  for (let index = 0; index < (await videoTriggers.count()); index++) {
    const trigger = videoTriggers.nth(index)
    await trigger.click()
    const dialog = page.getByRole('dialog')
    const player = dialog.locator('video')
    await player.waitFor()
    await page.waitForFunction(
      () => document.querySelector('video')?.readyState >= 1,
    )
    const state = await player.evaluate((video) => ({
      preload: video.preload,
      controls: video.controls,
      playsInline: video.playsInline,
      autoplay: video.autoplay,
      paused: video.paused,
      duration: video.duration,
      width: video.videoWidth,
      height: video.videoHeight,
    }))
    assert.equal(state.preload, 'metadata')
    assert(
      state.controls && state.playsInline && !state.autoplay && state.paused,
    )
    await player.evaluate(async (video) => {
      window.__qaVideo = video
      video.muted = true
      await video.play()
    })
    await page.waitForFunction(
      () => document.querySelector('video')?.currentTime > 0.2,
    )
    await dialog.getByRole('button', { name: 'Close viewer' }).click()
    assert.equal(await page.evaluate(() => window.__qaVideo.paused), true)
    assert.equal(await page.locator('video').count(), 0)
    report.videos.push({
      name: await trigger.getAttribute('aria-label'),
      ...state,
      playback: true,
      pausedOnClose: true,
    })
  }
  assert.equal(
    await page.locator('a[href="mailto:racadagds@gmail.com"]').count(),
    1,
  )
  await page.getByRole('button', { name: 'Copy email address' }).click()
  await page
    .getByRole('button', { name: 'Email copied', exact: true })
    .waitFor()
  assert.equal(
    await page.evaluate(() => navigator.clipboard.readText()),
    'racadagds@gmail.com',
  )
  report.checks.push(
    'Mailto target; clipboard contents and visible copy success',
  )
  assert.deepEqual(errors, [], 'Unexpected browser errors')
  assert.deepEqual(failedRequests, [], 'Missing assets or failed responses')
  report.checks.push('No missing assets or browser console errors')
  const errorPage = await context.newPage()
  await errorPage.route('**/media/*.mp4', (route) => route.abort())
  await errorPage.goto(baseURL, { waitUntil: 'networkidle' })
  await errorPage.locator('.video-preview').first().click()
  await errorPage
    .getByRole('status')
    .filter({ hasText: 'The video could not load.' })
    .waitFor()
  await errorPage.unroute('**/media/*.mp4')
  await errorPage
    .getByRole('button', { name: 'Try again', exact: true })
    .click()
  await errorPage.waitForFunction(
    () => document.querySelector('video')?.readyState >= 1,
  )
  await errorPage.getByRole('button', { name: 'Close viewer' }).click()
  await errorPage.evaluate(() =>
    Object.defineProperty(navigator.clipboard, 'writeText', {
      value: async () => {
        throw new Error('Simulated clipboard denial')
      },
      configurable: true,
    }),
  )
  await errorPage.getByRole('button', { name: 'Copy email address' }).click()
  await errorPage
    .getByRole('status')
    .filter({ hasText: 'Copy is unavailable.' })
    .waitFor()
  await errorPage.close()
  report.checks.push(
    'Simulated video failure, successful retry, and clipboard-denial feedback',
  )
  const motionStyle = await page.evaluate(() => ({
    scrolling: getComputedStyle(document.documentElement).scrollBehavior,
    transition: getComputedStyle(document.querySelector('.reveal'))
      .transitionDuration,
  }))
  assert.equal(motionStyle.scrolling, 'auto')
  assert.equal(motionStyle.transition, '0s')
  report.checks.push(
    'Reduced motion disables smooth scrolling and entrance transitions',
  )
  await writeFile(
    resolve(directory, 'browser-report.json'),
    JSON.stringify({ ...report, errors, failedRequests }, null, 2),
  )
  console.log(JSON.stringify(report, null, 2))
  assert(
    report.accessibility.every((result) => !result.violations.length),
    'Automated accessibility violations; inspect .qa/browser-report.json',
  )
} catch (error) {
  await writeFile(
    resolve(directory, 'browser-report.json'),
    JSON.stringify(
      { ...report, errors, failedRequests, failure: error.message },
      null,
      2,
    ),
  )
  await page
    .screenshot({ path: resolve(directory, 'failure.png'), fullPage: true })
    .catch(() => {})
  throw error
} finally {
  await browser.close()
}
