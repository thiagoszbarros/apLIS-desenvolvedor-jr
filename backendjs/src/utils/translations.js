const translations = {
  pt: {
    created: 'Paciente criado com sucesso',
    updated: 'Paciente atualizado com sucesso',
    deleted: 'Paciente excluído com sucesso',
    error: 'Erro ao processar solicitação',
    not_found: 'Paciente não encontrado',
    duplicate_cpf: 'CPF já cadastrado.'
  },
  en: {
    created: 'Patient created successfully',
    updated: 'Patient updated successfully',
    deleted: 'Patient deleted successfully',
    error: 'Error processing request',
    not_found: 'Patient not found',
    duplicate_cpf: 'CPF already registered.'
  }
};

const getTranslator = (acceptLanguage) => {
  const lang = acceptLanguage?.toLowerCase().includes('en') ? 'en' : 'pt';
  return (key) => translations[lang][key] || key;
};

module.exports = getTranslator;
