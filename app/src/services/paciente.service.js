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