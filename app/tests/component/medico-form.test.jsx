import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { I18nextProvider } from 'react-i18next'
import { Toaster } from 'sonner'
import i18n from '../../src/i18n'
import MedicoForm from '../../src/pages/medico-form'

vi.mock('../../src/services', () => ({
  createMedico: vi.fn(),
  updateMedico: vi.fn(),
  getMedico: vi.fn(),
}))

import { createMedico } from '../../src/services'

function renderForm() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={queryClient}>
      <I18nextProvider i18n={i18n}>
        <MemoryRouter initialEntries={['/medicos/novo']}>
          <Routes>
            <Route path="/medicos/novo" element={<MedicoForm mode="create" />} />
            <Route path="/medicos" element={<div>lista de médicos</div>} />
          </Routes>
        </MemoryRouter>
        <Toaster />
      </I18nextProvider>
    </QueryClientProvider>,
  )
}

describe('MedicoForm (create)', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('pt-BR')
    createMedico.mockReset()
  })

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('preenche, submete e chama createMedico com payload camelCase', async () => {
    createMedico.mockResolvedValue({
      message: 'Médico criado com sucesso',
      data: { id: 1, nome: 'Abner', crm: '12345', ufCrm: 'CE' },
    })

    const user = userEvent.setup()
    renderForm()

    await user.type(screen.getByLabelText('Nome'), 'Abner')
    await user.type(screen.getByLabelText('CRM'), '12345')
    await user.type(screen.getByLabelText('UF'), 'CE')
    await user.click(screen.getByRole('button', { name: /salvar/i }))

    expect(createMedico).toHaveBeenCalledWith({ nome: 'Abner', crm: '12345', ufCrm: 'CE' })
    expect(await screen.findByText('Médico criado com sucesso')).toBeInTheDocument()
  })

  it('mostra erros de validação client-side quando campos vazios', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.click(screen.getByRole('button', { name: /salvar/i }))

    const errors = await screen.findAllByRole('alert')
    expect(errors.length).toBeGreaterThanOrEqual(3)
    expect(createMedico).not.toHaveBeenCalled()
  })
})
