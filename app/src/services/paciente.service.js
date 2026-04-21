const API_URL = 'http://localhost:8001/api/v1/pacientes';

export async function getPacientes() {
    const response = await fetch(API_URL);
    const json = await response.json();
    return json;
}

export async function createPaciente(data) {
    await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
}