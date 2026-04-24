import { useEffect, useState } from 'react';
import {
    getPacientes,
    createPaciente,
    updatePaciente,
    deletePaciente
} from '../services/paciente.service';

export default function PacienteList() {
    const [pacientes, setPacientes] = useState([]);
    const [form, setForm] = useState({
        nome: '',
        dataNascimento: '',
        cpf: '',
        carteirinha: ''
    });
    const [editingId, setEditingId] = useState(null);

    async function load() {
        const data = await getPacientes();
        setPacientes(data);
    }

    useEffect(() => {
        (async () => {
            await load();
        })();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            if (editingId) {
                await updatePaciente(editingId, form);
                setEditingId(null);
            } else {
                await createPaciente(form);
            }

            setForm({ nome: '', dataNascimento: '', cpf: '', carteirinha: '' });
            load();
        } catch (err) {
            alert(err.message);
        }
    }

    function handleEdit(p) {
        setForm(p);
        setEditingId(p.id);
    }

    async function handleDelete(id) {
        if (!confirm('Deseja excluir?')) return;

        try {
            await deletePaciente(id);
            load();
        } catch (err) {
            alert(err.message);
        }
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-4">Pacientes</h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-4 gap-2 mb-6">
                <input className="border p-2 rounded" placeholder="Nome"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                />
                <input className="border p-2 rounded" placeholder="Nascimento"
                    value={form.dataNascimento}
                    onChange={(e) => setForm({ ...form, dataNascimento: e.target.value })}
                />
                <input className="border p-2 rounded" placeholder="CPF"
                    value={form.cpf}
                    onChange={(e) => setForm({ ...form, cpf: e.target.value })}
                />
                <input className="border p-2 rounded" placeholder="Carteirinha"
                    value={form.carteirinha}
                    onChange={(e) => setForm({ ...form, carteirinha: e.target.value })}
                />

                <button className="bg-blue-600 text-white rounded px-4">
                    {editingId ? 'Atualizar' : 'Adicionar'}
                </button>
            </form>

            <ul className="space-y-2">
                {pacientes.map((p) => (
                    <li key={p.id} className="flex justify-between items-center border p-3 rounded shadow-sm">
                        <span>
                            {p.nome} - CPF: {p.cpf}
                        </span>

                        <div className="space-x-2">
                            <button
                                onClick={() => handleEdit(p)}
                                className="bg-yellow-400 px-2 py-1 rounded"
                            >
                                Editar
                            </button>

                            <button
                                onClick={() => handleDelete(p.id)}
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