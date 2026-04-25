import { useCrud } from '../hooks/useCrud';
import Form from './Form';
import List from './List';

import {
    getMedicos,
    createMedico,
    updateMedico,
    deleteMedico
} from '../services/medico.service';

import { UFS } from '../constants/ufs';

import { translate } from '../i18n';

export default function MedicoList() {
    const crud = useCrud({
        getAll: getMedicos,
        create: createMedico,
        update: updateMedico,
        remove: deleteMedico,
        initialForm: { nome: '', CRM: '', UFCRM: '' }
    });

    return (
        <div className="p-6">
            <h2 className="text-2xl font-semibold mb-4">{translate('medico.title')}</h2>
            <Form
                fields={[
                    { name: 'nome', label: `${translate('medico.nome')}` },
                    { name: 'CRM', label: `${translate('medico.crm')}` },
                    { name: 'UFCRM', label: `${translate('medico.uf')}`, type: 'select', options: UFS }
                ]}
                form={crud.form}
                setForm={crud.setForm}
                onSubmit={crud.handleSubmit}
                isEditing={!!crud.editingId}
            />

            <List
                items={crud.data}
                renderItem={medico => `${medico.nome} - ${medico.CRM}/${medico.UFCRM}`}
                onEdit={crud.handleEdit}
                onDelete={crud.handleDelete}
            />
        </div>
    );
}