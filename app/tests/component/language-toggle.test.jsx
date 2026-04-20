import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nextProvider } from 'react-i18next'
import i18n from '../../src/i18n'
import LanguageToggle from '../../src/language-toggle'

function renderWithI18n() {
  return render(
    <I18nextProvider i18n={i18n}>
      <LanguageToggle />
    </I18nextProvider>,
  )
}

describe('LanguageToggle', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('pt-BR')
  })

  it('mostra ambas as opções de idioma como botões acessíveis', () => {
    renderWithI18n()
    expect(screen.getByRole('button', { name: /português/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /inglês/i })).toBeInTheDocument()
  })

  it('marca o idioma atual como pressionado', () => {
    renderWithI18n()
    const pt = screen.getByRole('button', { name: /português/i })
    expect(pt).toHaveAttribute('aria-pressed', 'true')
  })

  it('clicar em "EN" muda o idioma e reflete no aria-pressed', async () => {
    const user = userEvent.setup()
    renderWithI18n()
    await user.click(screen.getByRole('button', { name: /inglês/i }))
    expect(i18n.language).toBe('en')
    expect(screen.getByRole('button', { name: /english/i })).toHaveAttribute('aria-pressed', 'true')
  })
})
