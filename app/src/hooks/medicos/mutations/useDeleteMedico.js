import { useMutation, useQueryClient } from '@tanstack/react-query'
import { medicosApi } from '../../../api'

export function useDeleteMedico() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => medicosApi.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['medicos'] }),
  })
}
