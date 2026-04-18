import { RefreshCw, Save } from 'lucide-react'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useI18n } from '../../contexts/I18nContext'
import { useUpdatePaciente } from '../../hooks'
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
    { key: 'cpf', labelKey: 'campo_cpf', placeholder: 'placeholder_cpf', validation: {} },
    { key: 'data_nascimento', labelKey: 'campo_data_nascimento', type: 'date', validation: {} },
    { key: 'carteirinha', labelKey: 'campo_carteirinha', placeholder: 'placeholder_carteirinha', validation: {} },
]

function toDateInputValue(value) {
    if (!value) return ''
    return String(value).split('T')[0]
}

export function PacienteUpdateDialog({ paciente, onClose }) {
    const { t } = useI18n()
    const updateMutation = useUpdatePaciente()
    const { register, handleSubmit, reset, formState: { errors } } = useForm()

    useEffect(() => {
        if (paciente) {
            reset({
                nome: paciente.nome ?? '',
                cpf: paciente.cpf ?? '',
                data_nascimento: toDateInputValue(paciente.dataNascimento),
                carteirinha: paciente.carteirinha ?? '',
            })
        }
    }, [paciente, reset])

    function onSubmit(data) {
        updateMutation.mutate({
            id: paciente.id,
            data: {
                nome: data.nome,
                cpf: data.cpf,
                dataNascimento: data.data_nascimento,
                carteirinha: data.carteirinha,
            },
        }, {
            onSuccess: onClose,
            onError: (e) => alert(e.message),
        })
    }

    return (
        <Dialog open={!!paciente} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{t('editar')} {t('pacientes')}</DialogTitle>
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
