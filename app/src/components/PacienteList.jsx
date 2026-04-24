import { useEffect, useState } from 'react';
import { getPacientes, createPaciente } from '../services/paciente.service';

export default function PacienteList() {
    const [pacientes, setPacientes] = useState([]);
    const [form, setForm] = useState({ 
        nome: '',
        dataNascimento: '',
        cpf: '',
        carteirinha: ''
    });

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
            await createPaciente(form);
            load();
        } catch (err) {
            alert(err.message);
        }
    }

    return (
        <div className="p-4">
            <h2 className="text-xl mb-4">Pacientes</h2>

            <form onSubmit={handleSubmit} className="mb-4 space-y-2">
                <input placeholder="Nome" onChange={(e) => setForm({ ...form, nome: e.target.value })} value={form.nome} className="border p-1" />
                <input placeholder="Data de Nascimento" onChange={(e) => setForm({ ...form, dataNascimento: e.target.value })} value={form.dataNascimento} className="border p-1" />
                <input placeholder="CPF" onChange={(e) => setForm({ ...form, cpf: e.target.value })} value={form.cpf} className="border p-1" />
                <input placeholder="Carteirinha" onChange={(e) => setForm({ ...form, carteirinha: e.target.value })} value={form.carteirinha} className="border p-1" />
                <button className="bg-blue-500 text-white px-2 py-1">Adicionar</button>
            </form>

            <ul>
                {pacientes.map((paciente) => (
                    <li key={paciente.id} className="border-b py-2">
                        {paciente.nome} - CPF: {paciente.cpf} - Carteirinha: {paciente.carteirinha}
                    </li>
                ))}
            </ul>
        </div>
    );
}
