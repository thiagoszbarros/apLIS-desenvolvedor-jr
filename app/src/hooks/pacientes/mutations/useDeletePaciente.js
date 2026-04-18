import { useMutation, useQueryClient } from '@tanstack/react-query'
import { pacientesApi } from '../../../api'

export function useDeletePaciente() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => pacientesApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['pacientes'] }),
  })
}
