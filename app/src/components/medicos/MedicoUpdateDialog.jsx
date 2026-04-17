import { RefreshCw, Save } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useI18n } from '../../contexts/I18nContext'
import { useUpdateMedico } from '../../hooks'
import { Button } from '../ui/button'
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '../ui/dialog'
import { Input } from '../ui/input'
import { Label } from '../ui/label'

const FIELDS = [
    { key: 'nome', labelKey: 'campo_nome', required: true, validation: { required: true } },
    { key: 'CRM', labelKey: 'campo_crm', placeholder: 'placeholder_crm', required: true, validation: { required: true } },
    { key: 'UFCRM', labelKey: 'campo_ufcrm', placeholder: 'placeholder_ufcrm', required: true, validation: { required: true } },
]

export function MedicoUpdateDialog({ medico, onClose }) {
    const { t } = useI18n()
    const updateMutation = useUpdateMedico()
    const { register, handleSubmit, reset, formState: { errors } } = useForm()

    useEffect(() => {
        if (medico) {
            reset({
                nome: medico.nome ?? '',
                CRM: medico.CRM ?? '',
                UFCRM: medico.UFCRM ?? '',
            })
        }
    }, [medico, reset])

    function onSubmit(data) {
        updateMutation.mutate({ id: medico.id, data }, {
            onSuccess: onClose,
            onError: (e) => alert(e.message),
        })
    }

    return (
        <Dialog open={!!medico} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{t('editar')} {t('medicos')}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="grid gap-4 py-2">
                        {FIELDS.map((field) => (
                            <div key={field.key} className="grid gap-1.5">
                                <Label htmlFor={field.key} className="text-foreground">
                                    {t(field.labelKey)}{field.required && <span className="text-destructive ml-0.5">*</span>}
                                </Label>
                                <Input
                                    id={field.key}
                                    type={field.type ?? 'text'}
                                    placeholder={field.placeholder ? t(field.placeholder) : ''}
                                    aria-invalid={!!errors[field.key]}
                                    {...register(field.key, field.validation)}
                                />
                                {errors[field.key] && (
                                    <p className="text-sm text-destructive">{t('campo_obrigatorio')}</p>
                                )}
                            </div>
                        ))}
                    </div>
                    <DialogFooter className="gap-2">
                        <DialogClose asChild>
                            <Button type="button" variant="outline">{t('cancelar')}</Button>
                        </DialogClose>
                        <Button type="submit" disabled={updateMutation.isPending} className="gap-2">
                            {updateMutation.isPending ? <RefreshCw className="size-3.5 animate-spin" /> : <Save className="size-3.5" />}
                            {t('salvar')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
