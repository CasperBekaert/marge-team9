import { expect, test } from '@playwright/test'

for (const width of [390, 1100]) {
  test(`save sound stays readable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    await page.goto('/')
    const sound = page.getByRole('button', { name: /Bewaargeluid/ })
    await expect(sound).toHaveAttribute('aria-pressed', 'false')
    await expect(sound).toHaveCSS('color', 'rgb(28, 43, 41)')
    await sound.hover()
    await expect(sound).toHaveCSS('color', 'rgb(28, 43, 41)')
    await sound.press('Space')
    await expect(sound).toHaveAttribute('aria-pressed', 'true')
    await expect(sound).toHaveCSS('color', 'rgb(28, 43, 41)')
    await sound.press('Enter')
    await expect(sound).toHaveAttribute('aria-pressed', 'false')
  })

  test(`both maps point to De Krook at ${width}px`, async ({ page }) => {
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
          appointments: [{
            id: 1, name: 'Test', startsAt: '2027-01-08T11:00:00Z',
            status: 'confirmed', place: 'bibliotheek', proposer: 1, partner: 2,
          }],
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
}
