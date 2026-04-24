import { request } from './http';

const API_URL = '/api/node/api/v1/pacientes';

export async function getPacientes() {
    return await request(API_URL);
}

export async function createPaciente(data) {
    return await request(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
}

export async function updatePaciente(id, data) {
    return request(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
}

export async function deletePaciente(id) {
    return request(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
}