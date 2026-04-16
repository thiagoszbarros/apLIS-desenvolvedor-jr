import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { I18nextProvider } from 'react-i18next'
import { Toaster, toast } from 'sonner'
import './index.css'
import './i18n'
import i18n from './i18n'
import App from './app'
import ErrorBoundary from './error-boundary'
import MedicosList from './pages/medicos-list'
import MedicoForm from './pages/medico-form'
import PacientesList from './pages/pacientes-list'
import PacienteForm from './pages/paciente-form'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
    mutations: { retry: 0 },
  },
  queryCache: new QueryCache({
    onError: (err) => {
      if (err?.message) toast.error(err.message)
    },
  }),
  mutationCache: new MutationCache({
    onError: (err) => {
      if (err?.fieldErrors?.length) return
      if (err?.message) toast.error(err.message)
    },
  }),
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<App />}>
                <Route index element={<Navigate to="/medicos" replace />} />
                <Route path="medicos" element={<MedicosList />} />
                <Route path="medicos/novo" element={<MedicoForm mode="create" />} />
                <Route path="medicos/:id/editar" element={<MedicoForm mode="edit" />} />
                <Route path="pacientes" element={<PacientesList />} />
                <Route path="pacientes/novo" element={<PacienteForm mode="create" />} />
                <Route path="pacientes/:id/editar" element={<PacienteForm mode="edit" />} />
              </Route>
            </Routes>
          </BrowserRouter>
          <Toaster position="top-right" richColors />
        </QueryClientProvider>
      </ErrorBoundary>
    </I18nextProvider>
  </StrictMode>,
)
