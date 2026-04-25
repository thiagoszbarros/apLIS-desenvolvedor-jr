import { useCrud } from '../hooks/useCrud';
import Form from './Form';
import List from './List';
import { toDDMMYYYY } from '../utils/dateFormatter';

import {
    getPacientes,
    createPaciente,
    updatePaciente,
    deletePaciente
} from '../services/paciente.service';

import { translate } from '../i18n';

export default function PacienteList() {
    const crud = useCrud({
        getAll: getPacientes,
        create: createPaciente,
        update: updatePaciente,
        remove: deletePaciente,
        initialForm: { nome: '', dataNascimento: '', cpf: '', carteirinha: '' }
    });

    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-4">{translate('paciente.title')}</h2>

            <Form
                fields={[
                    {name: 'nome', label: `${translate('paciente.nome')}`},
                    {name: 'dataNascimento', label: `${translate('paciente.dataNascimento')}`, type: 'date'},
                    {name: 'cpf', label: `${translate('paciente.cpf')}`},
                    {name: 'carteirinha', label: `${translate('paciente.carteirinha')}`}
                ]}
                form={crud.form}
                setForm={crud.setForm}
                onSubmit={crud.handleSubmit}
                isEditing={!!crud.editingId}
                className="grid grid-cols-5 gap-2 mb-6"
            />

            <List
                items={crud.data}
                renderItem={(paciente => `${paciente.nome} - ${paciente.cpf} - ${toDDMMYYYY(paciente.dataNascimento)} - ${paciente.carteirinha}`)}
                onEdit={crud.handleEdit}
                onDelete={crud.handleDelete}
            />
        </div>
    );
}