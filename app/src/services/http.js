export async function request(url, options = {}) {
    const response = await fetch(url, options);

    let data;
    
    try {
        data = await response.json();
    } catch {
        throw new Error('Resposta inválida do servidor');
    }

    if (!response.ok) {
        throw new Error(data?.errors?.[0] || 'Erro na requisição');
    }

    return data;
}