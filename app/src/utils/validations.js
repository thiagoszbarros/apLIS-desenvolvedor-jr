/**
 * Validações para formulário de médicos
 */
export function validateMedico(form) {
  const errors = {};

  if (!form.nome || form.nome.trim().length < 3) {
    errors.nome = 'Nome deve ter pelo menos 3 caracteres';
  }

  if (!form.CRM || !/^\d+$/.test(form.CRM)) {
    errors.CRM = 'CRM deve conter apenas números';
  }

  if (!form.UFCRM || !/^[A-Z]{2}$/.test(form.UFCRM)) {
    errors.UFCRM = 'UF deve conter exatamente 2 letras maiúsculas';
  }

  return errors;
}

/**
 * Validações para formulário de pacientes
 */
export function validatePaciente(form) {
  const errors = {};

  if (!form.nome || form.nome.trim().length < 3) {
    errors.nome = 'Nome deve ter pelo menos 3 caracteres';
  }

  if (form.dataNascimento) {
    const nasc = new Date(form.dataNascimento + 'T00:00:00');
    const hoje = new Date();
    hoje.setHours(23, 59, 59, 999);
    if (nasc > hoje) {
      errors.dataNascimento = 'Data de nascimento não pode estar no futuro';
    }
  }

  if (!form.cpf) {
    errors.cpf = 'CPF é obrigatório';
  } else {
    const cpfLimpo = form.cpf.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) {
      errors.cpf = 'CPF deve ter 11 dígitos';
    }
  }

  return errors;
}

/**
 * Extrai mensagens de erro da resposta do backend
 */
export function getBackendErrors(err) {
  const errors = {};
  const status = err.response?.status;

  if (status === 422 && err.response?.data?.errors) {
    Object.assign(errors, err.response.data.errors);
  } else if (status === 400 && err.response?.data?.error) {
    errors.server = err.response.data.error;
  } else if (status >= 500) {
    errors.server = 'Erro no servidor. Tente novamente.';
  } else if (!err.response) {
    errors.server = 'Erro de conexão. Verifique se o backend está rodando.';
  } else {
    errors.server = 'Erro inesperado. Tente novamente.';
  }

  return errors;
}
