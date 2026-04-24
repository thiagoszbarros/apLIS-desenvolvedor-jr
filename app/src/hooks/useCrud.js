import { useEffect, useState } from 'react';
import { toYYYYMMDD } from '../utils/dateFormatter';



export function useCrud({ getAll, create, update, remove, initialForm }) {
    const [data, setData] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);

    async function load() {
        const items = await getAll();
        setData(items);
    }

    useEffect(() => {
        (async () => {
            await load();
        })();
    }, []);

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            console.log('Submitting form:', form);
            const payload = {
                ...form,
                dataNascimento: toYYYYMMDD(form.dataNascimento)
            }
            if (editingId) {
                await update(editingId, payload);
                setEditingId(null);
            } else {
                await create(payload);
            }

            setForm(initialForm);
            load();
        } catch (error) {
            alert(error.message);
        }
    }

    async function handleEdit(item) {
        setForm({
            ...item,
            dataNascimento: toYYYYMMDD(item.dataNascimento)
        });
        setEditingId(item.id);
    }

    async function handleDelete(id) {
        if (!confirm('Deseja excluir?')) return;

        try {
            await remove(id);
            load();
        } catch (error) {
            alert(error.message);
        }
    }

    return {
        data,
        form,
        setForm,
        editingId,
        handleSubmit,
        handleEdit,
        handleDelete
    };
}