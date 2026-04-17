import { useQuery } from '@tanstack/react-query'
import { pacientesApi } from '../../../api'

export function usePacientes() {
  return useQuery({
    queryKey: ['pacientes'],
    queryFn: pacientesApi.list,
  })
}
