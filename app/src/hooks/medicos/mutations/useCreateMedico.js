import { useMutation, useQueryClient } from '@tanstack/react-query'
import { medicosApi } from '../../../api'

export function useCreateMedico() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => medicosApi.create(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['medicos'] }),
  })
}
