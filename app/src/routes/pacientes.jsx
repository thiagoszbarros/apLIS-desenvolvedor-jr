import { Pencil, Plus, RefreshCw, Search, Trash2, Users, X } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Skeleton } from '../components/ui/skeleton'
import { useI18n } from '../contexts/I18nContext'
import { usePacientes } from '../hooks'
import { cn } from '../lib/utils'
import { PacienteCreateDialog } from '../components/pacientes/PacienteCreateDialog'
import { PacienteDeleteDialog } from '../components/pacientes/PacienteDeleteDialog'
import { PacienteUpdateDialog } from '../components/pacientes/PacienteUpdateDialog'

const FIELDS = [
    { key: 'nome' },
    { key: 'cpf' },
    { key: 'data_nascimento' },
    { key: 'carteirinha' },
]

const COLUMNS = ['col_id', 'campo_nome', 'campo_cpf', 'campo_data_nascimento', 'campo_carteirinha']

function renderRow(p) {
    const date = new Date(p.dataNascimento)
    return [
        <span className="font-mono text-xs text-muted-foreground">#{p.id}</span>,
        <span className="font-medium">{p.nome ?? '—'}</span>,
        <span className="font-mono text-xs">{p.cpf ?? '—'}</span>,
        <span className="font-mono text-xs">{date.toLocaleDateString() ?? '—'}</span>,
        <span className="font-mono text-xs">{`N. ${p.carteirinha ?? '—'}`}</span>,
    ]
}

export default function PacientesPage() {
    const { t } = useI18n()
    const { data: items = [], isLoading: loading, error, refetch } = usePacientes()

    const [search, setSearch] = useState('')
    const [createOpen, setCreateOpen] = useState(false)
    const [editTarget, setEditTarget] = useState(null)
    const [deleteTarget, setDeleteTarget] = useState(null)

    const filtered = items.filter((item) => {
        if (!search) return true
        return FIELDS.some((f) => {
            const v = item[f.key]
            return v != null && String(v).toLowerCase().includes(search.toLowerCase())
        })
    })

    const title = t('pacientes')

    return (
        <div className="flex flex-col gap-6 p-6">
            {/* Header */}
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
                        <Users className="size-4" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold font-syne text-foreground tracking-tight">{title}</h1>
                        <p className="text-sm text-muted-foreground">{t('pacientes_subtitulo')}</p>
                    </div>
                </div>
                <Button onClick={() => setCreateOpen(true)} className="gap-2 shrink-0">
                    <Plus className="size-4" />
                    {t('novo')} {title}
                </Button>
            </div>

            {/* Table card */}
            <div className="rounded-xl border border-border bg-card overflow-hidden">
                {/* Toolbar */}
                <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                        <Input
                            placeholder={t('buscar')}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-8 h-8 text-xs bg-background"
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                                <X className="size-3.5" />
                            </button>
                        )}
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="font-mono text-xs">{filtered.length}</Badge>
                        <Button variant="ghost" size="icon" onClick={() => refetch()} className="h-8 w-8" title={t('atualizar')}>
                            <RefreshCw className={cn('size-3.5', loading && 'animate-spin')} />
                        </Button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border bg-muted/30">
                                {COLUMNS.map((col) => (
                                    <th key={col} className="px-4 py-3 text-left text-xs font-semibold font-syne uppercase tracking-wider text-muted-foreground">
                                        {t(col)}
                                    </th>
                                ))}
                                <th className="px-4 py-3 text-right text-xs font-semibold font-syne uppercase tracking-wider text-muted-foreground">
                                    {t('acoes')}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <tr key={i} className="border-b border-border last:border-0">
                                        {COLUMNS.map((col) => (
                                            <td key={col} className="px-4 py-3"><Skeleton className="h-4 w-24" /></td>
                                        ))}
                                        <td className="px-4 py-3"><Skeleton className="h-4 w-16 ml-auto" /></td>
                                    </tr>
                                ))
                            ) : error ? (
                                <tr>
                                    <td colSpan={COLUMNS.length + 1} className="px-4 py-10 text-center text-sm text-destructive">
                                        {t('erro')}: {error.message}
                                    </td>
                                </tr>
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={COLUMNS.length + 1} className="px-4 py-10 text-center text-sm text-muted-foreground">
                                        {search ? t('sem_resultados') : t('nenhum_registro')}
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((item) => {
                                    const cells = renderRow(item)
                                    return (
                                        <tr key={item.id} className="border-b border-border last:border-0 hover:bg-accent/30 transition-colors group">
                                            {cells.map((cell, i) => (
                                                <td key={i} className="px-4 py-3 text-foreground">{cell}</td>
                                            ))}
                                            <td className="px-4 py-3">
                                                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditTarget(item)}>
                                                        <Pencil className="size-3.5" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => setDeleteTarget(item)}>
                                                        <Trash2 className="size-3.5" />
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <PacienteCreateDialog
                open={createOpen}
                onClose={() => setCreateOpen(false)}
            />

            <PacienteUpdateDialog
                paciente={editTarget}
                onClose={() => setEditTarget(null)}
            />

            <PacienteDeleteDialog
                target={deleteTarget}
                onClose={() => setDeleteTarget(null)}
            />
        </div>
    )
}
