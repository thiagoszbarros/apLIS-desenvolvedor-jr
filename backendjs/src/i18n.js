/**
 * @fileoverview Módulo de internacionalização (i18n) para o backend Node.js.
 *
 * Provê traduções das mensagens de resposta da API com base no header
 * 'Accept-Language' enviado pelo frontend. A função exportada 't()' é usada
 * nos controllers para retornar mensagens no idioma correto (PT ou EN).
 *
 * Para adicionar um novo idioma, inclua uma nova chave no objeto 'translations'
 * e atualize a lógica de detecção de idioma na função 't()'.
 *
 * @module i18n
 */

/**
 * Dicionário de traduções indexado por código de idioma.
 * @type {Object.<string, Object.<string, string>>}
 */
const translations = {
  pt: {
    paciente_created: 'Paciente criado com sucesso',
    paciente_updated: 'Paciente atualizado com sucesso',
    paciente_deleted: 'Paciente excluído com sucesso',
    paciente_not_found: 'Paciente não encontrado',
    invalid_data: 'Dados inválidos',
    invalid_cpf: 'O CPF deve conter exatamente 11 números.',
    invalid_birthdate: 'Por favor, insira uma data de nascimento válida (entre 1900 e hoje).',
    cpf_exists: 'Este CPF já pertence a outro paciente.',
    carteirinha_exists: 'Esta Carteirinha já pertence a outro paciente.',
    cpf_carteirinha_exists: 'Este CPF e Carteirinha já pertencem a outro paciente.',
  },
  en: {
    paciente_created: 'Patient created successfully',
    paciente_updated: 'Patient updated successfully',
    paciente_deleted: 'Patient deleted successfully',
    paciente_not_found: 'Patient not found',
    invalid_data: 'Invalid data',
    invalid_cpf: 'CPF must contain exactly 11 digits.',
    invalid_birthdate: 'Please enter a valid birth date (between 1900 and today).',
    cpf_exists: 'This CPF is already assigned to another patient.',
    carteirinha_exists: 'This Card ID is already assigned to another patient.',
    cpf_carteirinha_exists: 'This CPF and Card ID are already assigned to another patient.',
  }
};

/**
 * Retorna a tradução de uma chave com base no header 'Accept-Language' da requisição.
 *
 * Detecta o idioma a partir do primeiro valor do header. Caso o idioma não seja
 * suportado ou o header esteja ausente, usa português como padrão.
 *
 * @param {import('express').Request} req - Objeto de requisição Express.
 * @param {string} key - Chave da mensagem a ser traduzida.
 * @returns {string} Mensagem traduzida no idioma detectado, ou a própria chave se não encontrada.
 *
 * @example
 * t(req, 'paciente_created'); // 'Paciente criado com sucesso' (PT) ou 'Patient created successfully' (EN)
 */
const t = (req, key) => {
  const acceptLang = req.headers['accept-language'] || 'pt-BR';
  const lang = acceptLang.toLowerCase().startsWith('en') ? 'en' : 'pt';
  return translations[lang][key] || key;
};

module.exports = t;
