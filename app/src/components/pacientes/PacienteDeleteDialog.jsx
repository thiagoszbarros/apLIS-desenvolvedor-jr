import { RefreshCw } from 'lucide-react'
import { Button } from '../ui/button'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '../ui/dialog'
import { useI18n } from '../../contexts/I18nContext'
import { useDeletePaciente } from '../../hooks'

export function PacienteDeleteDialog({ target, onClose }) {
    const { t } = useI18n()
    const deleteMutation = useDeletePaciente()

    function handleDelete() {
        deleteMutation.mutate(target.id, { onSuccess: onClose, onError: (e) => alert(e.message) })
    }

    return (
        <Dialog open={!!target} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>{t('confirmar_exclusao')}</DialogTitle>
                </DialogHeader>
                <p className="text-sm text-muted-foreground py-2">
                    {t('exclusao_aviso')} <span className="font-semibold text-foreground">{target?.nome}</span>?
                </p>
                <DialogFooter className="gap-2">
                    <DialogClose asChild>
                        <Button variant="outline">{t('cancelar')}</Button>
                    </DialogClose>
                    <Button variant="destructive" onClick={handleDelete} disabled={deleteMutation.isPending} className="gap-2">
                        {deleteMutation.isPending && <RefreshCw className="size-3.5 animate-spin" />}
                        {t('excluir')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
