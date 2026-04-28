/**
 * @fileoverview Módulo de serviços HTTP centralizados.
 *
 * Este arquivo expõe duas funções (apiPhp e apiNode) que abstraem toda a
 * comunicação HTTP entre o frontend React e os dois backends da aplicação.
 * Ambas as funções injetam automaticamente os headers padrão (Content-Type
 * e Accept-Language) e lançam erros tipados quando a resposta não é bem-sucedida,
 * garantindo tratamento de erro uniformizado em toda a aplicação.
 */

/**
 * Realiza uma requisição HTTP para o backend PHP (Gerenciamento de Médicos).
 *
 * URL base: http://localhost:8000/api/v1
 *
 * @async
 * @param {string} url - Caminho relativo do endpoint. Ex: '/medicos' ou '/medicos/5'
 * @param {RequestInit} [options={}] - Opções padrão da Fetch API (method, body, headers, etc.)
 * @returns {Promise<any>} Dados JSON retornados pela API quando a resposta é bem-sucedida.
 * @throws {Error} Lança um erro com a mensagem de retorno da API (campo 'error') ou 'API Error'.
 *
 * @example
 * // Buscar todos os médicos
 * const medicos = await apiPhp('/medicos');
 *
 * @example
 * // Criar um novo médico
 * await apiPhp('/medicos', {
 *   method: 'POST',
 *   body: JSON.stringify({ nome: 'João', CRM: '123456', UFCRM: 'CE' })
 * });
 */
export const apiPhp = async (url, options = {}) => {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    // Envia o idioma atual do usuário para que o backend possa responder no idioma correto
    'Accept-Language': localStorage.getItem('i18nextLng') || 'pt-BR'
  };
  
  const response = await fetch(`http://localhost:8000/api/v1${url}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers, // permite sobrescrever headers individuais se necessário
    },
  });
  
  if (!response.ok) {
    // Tenta extrair o campo 'error' do JSON de resposta; cai em 'API Error' se não for JSON
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'API Error');
  }
  
  return response.json();
};

/**
 * Realiza uma requisição HTTP para o backend Node.js (Gerenciamento de Pacientes).
 *
 * URL base: http://localhost:3001/api/v1
 *
 * @async
 * @param {string} url - Caminho relativo do endpoint. Ex: '/pacientes' ou '/pacientes/3'
 * @param {RequestInit} [options={}] - Opções padrão da Fetch API (method, body, headers, etc.)
 * @returns {Promise<any>} Dados JSON retornados pela API quando a resposta é bem-sucedida.
 * @throws {Error} Lança um erro com a mensagem de retorno da API (campo 'error') ou 'API Error'.
 *
 * @example
 * // Buscar todos os pacientes
 * const pacientes = await apiNode('/pacientes');
 *
 * @example
 * // Atualizar um paciente
 * await apiNode('/pacientes/3', {
 *   method: 'PUT',
 *   body: JSON.stringify({ nome: 'Maria', cpf: '00011122233' })
 * });
 */
export const apiNode = async (url, options = {}) => {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    'Accept-Language': localStorage.getItem('i18nextLng') || 'pt-BR'
  };
  
  const response = await fetch(`http://localhost:3001/api/v1${url}`, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'API Error');
  }
  
  return response.json();
};
