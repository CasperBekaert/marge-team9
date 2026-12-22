import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('save sound stays readable', async ({ page }) => {
  await page.goto('/')
  const sound = page.getByRole('button', { name: /Bewaargeluid/ })
  const checkContrast = async () => {
    const audit = await new AxeBuilder({ page })
      .include('.sound-setting')
      .withRules(['color-contrast'])
      .analyze()
    expect(audit.violations).toEqual([])
  }
  await expect(sound).toHaveAttribute('aria-pressed', 'false')
  await checkContrast()
  await sound.hover()
  await checkContrast()
  await sound.press('Space')
  await expect(sound).toHaveAttribute('aria-pressed', 'true')
  await checkContrast()
  await sound.press('Enter')
  await expect(sound).toHaveAttribute('aria-pressed', 'false')
})

test('both maps point to De Krook', async ({ page }) => {
  // Use a simulated confirmation and keep the test independent of the map server.
  await page.route('https://www.openstreetmap.org/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '' }),
  )
  await page.route('**/api/mentor', (route) => {
    if (route.request().postDataJSON().action === 'demo') {
      return route.fulfill({ json: { token: 'example', demoMentorToken: 'example-mentor' } })
    }
    return route.fulfill({
      json: {
        me: 1,
        group: { name: 'Voorbeeldgroep', inviteCode: 'voorbeeld' },
        people: [{ id: 1, name: 'Voorbeeld', role: 'mentee', availability: [] }],
        appointments: [
          {
            id: 1,
            name: 'Test',
            startsAt: '2027-01-08T11:00:00Z',
            status: 'confirmed',
            place: 'bibliotheek',
            proposer: 1,
            partner: 2,
          },
        ],
      },
    })
  })
  await page.goto('/afspraak')
  await page.getByRole('button', { name: 'Open een eigen voorbeeldgroep' }).click()
  await expect(page.getByText(/Miriam Makebaplein 1/)).toBeVisible()
  const frame = page.locator('iframe.map-frame')
  await expect(frame).toHaveCount(0)
  await expect(page.getByRole('link', { name: 'Open de kaart op een aparte pagina' }))
    .toHaveAttribute('href', 'https://www.openstreetmap.org/?mlat=51.04905&mlon=3.7288#map=17/51.04905/3.7288')
  await page.getByRole('button', { name: 'Toon de kaart van OpenStreetMap' }).click()
  await expect(frame).toHaveAttribute('src', /marker=51\.04905%2C3\.7288$/)
})

test('the sound control follows the footer column and the tab icon loads', async ({ page }) => {
  await page.goto('/')
  const icon = page.locator('link[rel="icon"][type="image/svg+xml"]')
  await expect(icon).toHaveAttribute('href', /icon\.svg/)
  const response = await page.request.get(await icon.evaluate((el: HTMLLinkElement) => el.href))
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toContain('image/svg+xml')

  // Only wide screens expose a missing max-width on the sound settings.
  for (const width of [page.viewportSize()!.width, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    const column = await page.locator('.footer-bottom').boundingBox()
    const row = await page.locator('.sound-setting').boundingBox()
    expect(row!.x).toBeCloseTo(column!.x, 0)
    expect(row!.width).toBeCloseTo(column!.width, 0)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
})
