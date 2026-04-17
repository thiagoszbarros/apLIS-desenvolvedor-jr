import { useQuery } from '@tanstack/react-query'
import { medicosApi } from '../../../api'

export function useMedicos() {
  return useQuery({
    queryKey: ['medicos'],
    queryFn: medicosApi.list,
  })
}
