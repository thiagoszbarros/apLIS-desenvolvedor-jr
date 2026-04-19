export const listarPacientes = async () => {
  const res = await fetch('http://localhost:3001/api/v1/pacientes');
  return await res.json();
};

export const salvarPaciente = async (paciente) => {
  if (paciente.id) {
    await fetch(`http://localhost:3001/api/v1/pacientes/${paciente.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paciente)
    });
  } else {
    await fetch('http://localhost:3001/api/v1/pacientes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paciente)
    });
  }
};

export const excluirPaciente = async (id) => {
  await fetch(`http://localhost:3001/api/v1/pacientes/${id}`, {
    method: 'DELETE'
  });
};