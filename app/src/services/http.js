export async function request(url, options = {}) {
    const response = await fetch(url, options);

    let json;

    try {
        json = await response.json();
    } catch {
        throw new Error('Resposta inválida do servidor');
    }

    if (!response.ok) {
        throw new Error(json?.errors?.[0] || 'Erro na requisição');
    }

    // 🔥 AQUI ESTÁ A CORREÇÃO
    return json.data;
}