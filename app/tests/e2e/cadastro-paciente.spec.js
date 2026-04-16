import { expect, test } from '@playwright/test'

test('cadastra um paciente novo via sidebar e vê toast de sucesso', async ({ page }) => {
  const suffix = Date.now().toString().slice(-6)
  const cpf = `${Date.now()}`.padStart(11, '0').slice(-11)
  const carteirinha = `E2E-${suffix}`

  await page.goto('/')
  await page.getByRole('link', { name: 'Pacientes' }).click()
  await page.getByRole('button', { name: 'Novo paciente' }).click()

  await page.getByLabel('Nome').fill(`E2E Paciente ${suffix}`)
  await page.getByLabel('CPF').fill(cpf)
  await page.getByLabel('Carteirinha').fill(carteirinha)
  await page.getByLabel('Data de nascimento').fill('1990-05-05')
  await page.getByRole('button', { name: 'Salvar' }).click()

  await expect(page.getByText('Paciente criado com sucesso')).toBeVisible({ timeout: 10_000 })
  await expect(page).toHaveURL(/\/pacientes$/)
  await expect(page.getByRole('cell', { name: `E2E Paciente ${suffix}` })).toBeVisible()
})
