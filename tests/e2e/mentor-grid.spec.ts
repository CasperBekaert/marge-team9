import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('one Tab reaches save, and a lost reply preserves the chosen half hour', async ({ page }) => {
  // Keep the simulated outage local to this page. No demo records are created.
  let saved: string[] = []
  let offline = true
  await page.route('**/api/mentor', async (route) => {
    const body = route.request().postDataJSON()
    if (body.action === 'demo') {
      return route.fulfill({ json: { token: 'example', demoMentorToken: 'example-mentor' } })
    }
    if (body.action === 'availability') {
      if (offline) return route.abort('internetdisconnected')
      saved = body.slots
    }
    return route.fulfill({
      json: {
        me: 1,
        group: { name: 'Voorbeeldgroep', inviteCode: 'voorbeeld' },
        people: [{ id: 1, name: 'Voorbeeld', role: 'mentee', availability: saved }],
        appointments: [],
      },
    })
  })
  await page.goto('/afspraak')
  await page.getByRole('button', { name: 'Open een eigen voorbeeldgroep' }).click()
  // Next week always starts with seven available days, even on Sunday evening.
  const next = page.getByRole('button', { name: 'Volgende week' })
  await next.click()
  const grid = page.getByRole('grid', { name: 'Mijn beschikbaarheid' })
  await expect(grid.locator('button[tabindex="0"]')).toHaveCount(1)
  await page.keyboard.press('Tab')
  await expect(grid.getByRole('button').first()).toBeFocused()
  for (const key of ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'End']) {
    await page.keyboard.press(key)
  }
  await expect(grid.getByRole('button').nth(6)).toBeFocused()
  await page.keyboard.press('Home')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowDown')
  const choice = grid.getByRole('button').nth(8)
  await expect(choice).toBeFocused()
  await page.keyboard.press('Space')
  await expect(choice).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Enter')
  await expect(choice).toHaveAttribute('aria-pressed', 'false')
  await page.keyboard.press('Enter')
  const save = page.getByRole('button', { name: 'Bewaar beschikbaarheid' })
  await page.keyboard.press('Tab')
  await expect(save).toBeFocused()
  await page.keyboard.press('Enter')
  const error = page.getByRole('alert').filter({ hasText: 'Geen bevestiging ontvangen' })
  await expect(error).toBeVisible()
  await expect(choice).toHaveAttribute('aria-pressed', 'true')
  await expect(save).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(choice).toBeFocused()
  await page.keyboard.press('Tab')
  offline = false
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Alles opgeslagen' })).toBeFocused()
  await expect(error).toHaveCount(0)
  expect(saved).toEqual([(await choice.getAttribute('id'))?.slice('slot-'.length)])
  await expect(choice).toHaveAttribute('aria-pressed', 'true')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  const audit = await new AxeBuilder({ page }).include('.calendar-scroll').analyze()
  expect(audit.violations.filter((v) => ['serious', 'critical'].includes(v.impact || ''))).toEqual(
    [],
  )
})
