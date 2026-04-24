import { useEffect, useState } from 'react';
import {
    getMedicos,
    createMedico,
    updateMedico,
    deleteMedico
} from '../services/medico.service';

export default function MedicoList() {
    const [medicos, setMedicos] = useState([]);
    const [form, setForm] = useState({ nome: '', CRM: '', UFCRM: '' });
    const [editingId, setEditingId] = useState(null);

    async function load() {
        const data = await getMedicos();
        setMedicos(data);
    }

    useEffect(() => {
        let isMounted = true;

        async function fetchData() {
            const data = await getMedicos();
            if (isMounted) {
            setMedicos(data);
            }
        }

        fetchData();

        return () => {
            isMounted = false;
        };
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            if (editingId) {
                await updateMedico(editingId, form);
                setEditingId(null);
            } else {
                await createMedico(form);
            }

            setForm({ nome: '', CRM: '', UFCRM: '' });
            load();
        } catch (err) {
            alert(err.message);
        }
    }

    function handleEdit(medico) {
        setForm(medico);
        setEditingId(medico.id);
    }

    async function handleDelete(id) {
        if (!confirm('Deseja excluir?')) return;

        try {
            await deleteMedico(id);
            load();
        } catch (err) {
            alert(err.message);
        }
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Médicos</h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-2 mb-6">
                <input className="border p-2 rounded" placeholder="Nome"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                />
                <input className="border p-2 rounded" placeholder="CRM"
                    value={form.CRM}
                    onChange={(e) => setForm({ ...form, CRM: e.target.value })}
                />
                <input className="border p-2 rounded" placeholder="UF"
                    value={form.UFCRM}
                    onChange={(e) => setForm({ ...form, UFCRM: e.target.value })}
                />

                <button className="bg-blue-600 text-white rounded px-4">
                    {editingId ? 'Atualizar' : 'Adicionar'}
                </button>
            </form>

            <ul className="space-y-2">
                {medicos.map((m) => (
                    <li key={m.id} className="flex justify-between items-center border p-3 rounded shadow-sm">
                        <span>
                            {m.nome} - {m.CRM}/{m.UFCRM}
                        </span>

                        <div className="space-x-2">
                            <button
                                onClick={() => handleEdit(m)}
                                className="bg-yellow-400 px-2 py-1 rounded"
                            >
                                Editar
                            </button>

                            <button
                                onClick={() => handleDelete(m.id)}
                                className="bg-red-500 text-white px-2 py-1 rounded"
                            >
                                Excluir
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}