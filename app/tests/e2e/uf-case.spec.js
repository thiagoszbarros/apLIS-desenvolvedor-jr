import { expect, test } from '@playwright/test'

test('aceita UF minúsculo e normaliza para maiúsculo na lista', async ({ page }) => {
  const suffix = Date.now().toString().slice(-6)

  await page.goto('/medicos/novo')
  await page.getByLabel('Nome').fill(`UF Case ${suffix}`)
  await page.getByLabel('CRM').fill(suffix)
  await page.getByLabel('UF').fill('ce')
  await page.getByRole('button', { name: 'Salvar' }).click()

  await expect(page.getByText('Médico criado com sucesso')).toBeVisible({ timeout: 10_000 })
  await expect(page).toHaveURL(/\/medicos$/)

  const row = page.getByRole('row', { name: new RegExp(`UF Case ${suffix}`) })
  await expect(row.getByRole('cell', { name: 'CE', exact: true })).toBeVisible()
})

test('409 duplicado em medico mostra alerta inline sob o campo CRM', async ({ page }) => {
  await page.goto('/medicos/novo')
  await page.getByLabel('Nome').fill('Duplicado Inline')
  await page.getByLabel('CRM').fill('123456') // mesmo CRM do seed "João da Silva"
  await page.getByLabel('UF').fill('CE')
  await page.getByRole('button', { name: 'Salvar' }).click()

  const crmField = page.locator('div.form-field', { has: page.locator('#crm') })
  await expect(crmField.getByRole('alert')).toBeVisible({ timeout: 10_000 })
})

test('409 duplicado em paciente mostra alerta inline sob o campo CPF', async ({ page }) => {
  await page.goto('/pacientes/novo')
  await page.getByLabel('Nome').fill('Duplicado Paciente')
  await page.getByLabel('CPF').fill('12345678909') // mesmo CPF do seed "João da Silva"
  await page.getByLabel('Carteirinha').fill(`UNIQ-${Date.now()}`)
  await page.getByLabel('Data de nascimento').fill('1990-05-05')
  await page.getByRole('button', { name: 'Salvar' }).click()

  const cpfField = page.locator('div.form-field', { has: page.locator('#cpf') })
  await expect(cpfField.getByRole('alert')).toBeVisible({ timeout: 10_000 })
})
