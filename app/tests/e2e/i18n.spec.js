import { expect, test } from '@playwright/test'

test('troca idioma para inglês antes do submit e o toast da API vem traduzido', async ({ page }) => {
  const suffix = Date.now().toString().slice(-6)

  await page.goto('/')
  await page.getByRole('button', { name: 'Inglês' }).click()

  await expect(page.getByRole('link', { name: 'Doctors' })).toBeVisible()

  await page.getByRole('link', { name: 'Doctors' }).click()
  await page.getByRole('button', { name: 'New doctor' }).click()

  await page.getByLabel('Name').fill(`E2E i18n ${suffix}`)
  await page.getByLabel('CRM').fill(suffix)
  await page.getByLabel('State').fill('SP')
  await page.getByRole('button', { name: 'Save' }).click()

  await expect(page.getByText('Doctor created successfully')).toBeVisible({ timeout: 10_000 })
})
