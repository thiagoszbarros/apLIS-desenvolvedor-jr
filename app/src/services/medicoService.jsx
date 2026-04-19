export const listarMedicos = async () => {
  const res = await fetch('http://localhost/apLIS/backendphp/index.php/api/v1/medicos');
  return await res.json();
};

export const salvarMedico = async (medico) => {
  if (medico.id) {
    await fetch(`http://localhost/apLIS/backendphp/index.php/api/v1/medicos/${medico.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(medico)
    });
  } else {
    await fetch('http://localhost/apLIS/backendphp/index.php/api/v1/medicos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(medico)
    });
  }
};

export const excluirMedico = async (id) => {
  await fetch(`http://localhost/apLIS/backendphp/index.php/api/v1/medicos/${id}`, {
    method: 'DELETE'
  });
};