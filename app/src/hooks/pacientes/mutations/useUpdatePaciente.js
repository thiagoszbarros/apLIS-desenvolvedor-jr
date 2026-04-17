import { useMutation, useQueryClient } from '@tanstack/react-query'
import { pacientesApi } from '../../../api'

export function useUpdatePaciente() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => pacientesApi.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['pacientes'] }),
  })
}
