import { useEffect, useState } from 'react';
import { getMedicos, createMedico } from '../services/medico.service';

export default function MedicoList() {
    const [medicos, setMedicos] = useState([]);
    const [form, setForm] = useState({ nome: '', CRM: '', UFCRM: '' });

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
        await createMedico(form);
        setForm({ nome: '', crm: '', uf_crm: '' });
        load();
    }

    return (
        <div className="p-4">
            <h2 className="text-xl mb-4">Médicos</h2>

            <form onSubmit={handleSubmit} className="mb-4 space-y-2">
                <input
                    placeholder="Nome"
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    className="border p-1"
                />
                <input
                    placeholder="CRM"
                    value={form.crm}
                    onChange={(e) => setForm({ ...form, crm: e.target.value })}
                    className="border p-1"
                />
                <input
                    placeholder="UF"
                    value={form.uf_crm}
                    onChange={(e) => setForm({ ...form, uf_crm: e.target.value })}
                    className="border p-1"
                />
                <button className="bg-blue-500 text-white px-2 py-1">Adicionar</button>
            </form>

            <ul>
                {medicos.map((medico) => (
                    <li key={medico.id} className="border-b py-2">
                        {medico.nome} - CRM: {medico.crm}/{medico.uf_crm}
                    </li>
                ))}
            </ul>
        </div>
    );
}