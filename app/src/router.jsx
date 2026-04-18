import { createRootRoute, createRoute, createRouter, redirect } from '@tanstack/react-router'
import AppLayout from './App'
import MedicosPage from './routes/medicos'
import PacientesPage from './routes/pacientes'

const rootRoute = createRootRoute({
  component: AppLayout,
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: () => {
    throw redirect({ to: '/pacientes' })
  },
})

const pacientesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/pacientes',
  component: PacientesPage,
})

const medicosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/medicos',
  component: MedicosPage,
})

const routeTree = rootRoute.addChildren([indexRoute, pacientesRoute, medicosRoute])

export const router = createRouter({ routeTree })
