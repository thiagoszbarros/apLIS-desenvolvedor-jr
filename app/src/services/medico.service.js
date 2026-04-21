const API_URL = 'http://localhost:8000/api/v1/medicos';

export async function getMedicos() {
    const response = await fetch(API_URL);
    const json = await response.json();
    return json.data;
}

export async function createMedico(data) {
    await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
}