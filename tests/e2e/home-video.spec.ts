import { expect, test } from '@playwright/test'

test('the home page explains Marge in a film with captions, and never plays by itself', async ({ page, request }) => {
  await page.goto('/')
  const film = page.locator('.video-guide video')
  expect(await film.evaluate((v: HTMLVideoElement) => [v.paused, v.autoplay, v.controls])).toEqual([true, false, true])
  for (const file of ['marge-uitleg.mp4', 'marge-uitleg.jpg', 'marge-uitleg.nl.vtt']) {
    expect((await request.get(`/video/${file}`)).status(), file).toBe(200)
  }
  expect((await film.locator('track').getAttribute('src'))).toBe('/video/marge-uitleg.nl.vtt')
  await page.getByText('Lees de gesproken tekst', { exact: true }).click()
  await expect(page.getByText(/Welkom bij Marge\. Je hoeft je eerste jaar/)).toBeVisible()
})
