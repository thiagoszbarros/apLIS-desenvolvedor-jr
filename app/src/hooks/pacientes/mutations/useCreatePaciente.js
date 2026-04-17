import { useMutation, useQueryClient } from '@tanstack/react-query'
import { pacientesApi } from '../../../api'

export function useCreatePaciente() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => pacientesApi.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['pacientes'] }),
  })
}
