import { expect, test } from '@playwright/test'

test('cadastra um médico novo via sidebar e vê toast de sucesso', async ({ page }) => {
  const suffix = Date.now().toString().slice(-6)
  const crm = suffix

  await page.goto('/')
  await expect(page).toHaveURL(/\/medicos$/)

  await page.getByRole('link', { name: 'Médicos' }).click()
  await page.getByRole('button', { name: 'Novo médico' }).click()

  await page.getByLabel('Nome').fill(`E2E Medico ${suffix}`)
  await page.getByLabel('CRM').fill(crm)
  await page.getByLabel('UF').fill('CE')
  await page.getByRole('button', { name: 'Salvar' }).click()

  await expect(page.getByText('Médico criado com sucesso')).toBeVisible({ timeout: 10_000 })
  await expect(page).toHaveURL(/\/medicos$/)
  await expect(page.getByRole('cell', { name: `E2E Medico ${suffix}` })).toBeVisible()
})
