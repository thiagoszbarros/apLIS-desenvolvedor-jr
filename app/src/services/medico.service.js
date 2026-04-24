import { request } from './http';

const API_URL = '/api/php/api/v1/medicos';

export async function getMedicos() {
    return await request(API_URL);
}

export async function createMedico(data) {
    return await request(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
}

export async function updateMedico(id, data) {
    return request(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
}

export async function deleteMedico(id) {
    return request(`${API_URL}/${id}`, {
        method: 'DELETE'
    });
}