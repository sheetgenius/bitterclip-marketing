import { test, expect } from '@playwright/test'

// Pricing-section truth: every claim here must be live product behavior, and
// both public-plan CTAs must carry their durable key into signup and Billing.
test.describe('pricing section', () => {
  test('Creator and Producer CTAs carry their plan params', async ({ page }) => {
    await page.goto('/')
    const pricing = page.locator('#pricing')

    const creatorCta = pricing.getByRole('link', { name: /Choose Creator/ })
    await expect(creatorCta).toBeVisible()
    expect(await creatorCta.getAttribute('href')).toContain('plan=clip')

    const producerCta = pricing.getByRole('link', { name: /Choose Producer/ })
    await expect(producerCta).toBeVisible()
    expect(await producerCta.getAttribute('href')).toContain('plan=pro')

    await expect(pricing.getByRole('link', { name: /Start free/ })).toHaveCount(0)
  })

  test('paid campaign attribution survives the marketing-to-app handoff', async ({ page }) => {
    await page.goto('/?utm_source=google&utm_medium=cpc&utm_campaign=clip_launch&utm_content=ad_a&gclid=audit-click-id')

    const heroCta = page.getByRole('link', { name: /Start with Creator/ }).first()
    // The static HTML intentionally carries the unattributed fallback. Wait for
    // Nuxt to own the route query before asserting the client-side handoff.
    await expect(heroCta).toHaveAttribute('href', /utm_source=google/)
    const initialUrl = new URL(String(await heroCta.getAttribute('href')))
    expect(initialUrl.searchParams.get('utm_source')).toBe('google')
    expect(initialUrl.searchParams.get('utm_medium')).toBe('cpc')
    expect(initialUrl.searchParams.get('utm_campaign')).toBe('clip_launch')
    expect(initialUrl.searchParams.get('utm_content')).toBe('ad_a')
    expect(initialUrl.searchParams.get('gclid')).toBe('audit-click-id')
    expect(initialUrl.searchParams.get('plan')).toBe('clip')
    expect(initialUrl.searchParams.get('bc_surface')).toBe('homepage')
    expect(initialUrl.searchParams.get('bc_stage')).toBe('hero')
  })

  test('the page makes no deferred or unbuilt pricing claims', async ({ page }) => {
    await page.goto('/')
    const pricingText = await page.locator('#pricing').innerText()

    expect(pricingText).not.toContain('/year')
    expect(pricingText).not.toContain('4K')
    expect(pricingText).not.toContain('Add 5 more hours')
    expect(pricingText).not.toContain('annual')
    expect(pricingText).not.toContain('30-day refund')

    expect(pricingText).not.toContain('$9/month')
    expect(pricingText).not.toContain('Free')
    expect(pricingText).toContain('$24/month')
    expect(pricingText).toContain('$99/month')
    // Both plans charge from the first month and say so the same way: a price,
    // what it includes, and one line of terms. No trial and nothing free.
    expect(pricingText).toContain('For a few recordings a month.')
    expect(pricingText.match(/Month to month · cancel anytime/g)).toHaveLength(2)
    expect(pricingText).not.toContain('$0')
    expect(pricingText).not.toMatch(/\$1(?!\d)/)
    expect(pricingText.toLowerCase()).not.toContain('trial')
    expect(pricingText).not.toContain('7 days')
    expect(pricingText).not.toContain('cancel-before')
    expect(pricingText).not.toContain('not a credit toward the monthly price')
    expect(pricingText).toContain('10 source-footage hours per billing period')
    expect(pricingText).toContain('$10 included agent work, at model cost plus 15%')
    expect(pricingText).toContain('Clean exports · files up to 4 GB')
    expect(pricingText).toContain('Live Studio with one guest')
    expect(pricingText).toContain('Top up agent work by $20, $50, or $100')
    expect(pricingText).toContain('50 source-footage hours per billing period')
    expect(pricingText).toContain('$40 included agent work')
    expect(pricingText).toContain('Live Studio · async recording for up to 25 people')
    expect(pricingText).toContain('Clean exports · files up to 20 GB')
    expect(pricingText).toContain('Priority rendering · agent work top-ups of $20, $50, or $100')
    // The buyer never meets the internal payments layer: the redirect is Stripe-hosted.
    expect(pricingText).not.toContain('Bitter Checkout')
    expect(pricingText).not.toContain('one revised cut')
    expect(pricingText).not.toContain('proof export')
    expect(pricingText).not.toContain('agent balance')
    expect(pricingText).not.toContain('your exact charge date')
    expect(pricingText).not.toContain('displayed trial end')
    expect(pricingText).not.toContain('30%')
    expect(pricingText).not.toContain('service fee')
  })

  test('keeps both public plans usable on a narrow viewport', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/#pricing')

    const pricing = page.locator('#pricing')
    await expect(pricing.getByRole('link', { name: /Choose Creator/ })).toBeVisible()
    await pricing.getByRole('link', { name: /Choose Producer/ }).scrollIntoViewIfNeeded()
    await expect(pricing.getByRole('link', { name: /Choose Producer/ })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  })

  test('keeps the pricing anchor stable while deferred media loads', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')

    const editorImage = page.locator('#how img')
    const reservedBox = await editorImage.boundingBox()
    expect(reservedBox).not.toBeNull()
    expect(reservedBox!.width / reservedBox!.height).toBeCloseTo(2560 / 1252, 2)

    await page.getByLabel('Primary').getByRole('link', { name: 'Pricing' }).click()
    await expect(editorImage).toHaveAttribute('src', /sizzle-editor-5\.webp/)
    await expect.poll(async () => {
      const top = await page.locator('#pricing').evaluate((element) => element.getBoundingClientRect().top)
      return Math.round(top)
    }).toBe(112)

    const loadedBox = await editorImage.boundingBox()
    expect(loadedBox).not.toBeNull()
    expect(Math.abs(loadedBox!.height - reservedBox!.height)).toBeLessThanOrEqual(1)
  })
})
