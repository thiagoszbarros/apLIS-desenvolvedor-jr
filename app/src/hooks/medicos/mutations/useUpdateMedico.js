import { useMutation, useQueryClient } from '@tanstack/react-query'
import { medicosApi } from '../../../api'

export function useUpdateMedico() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => medicosApi.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['medicos'] }),
  })
}
