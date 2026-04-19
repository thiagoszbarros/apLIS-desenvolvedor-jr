import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  pt: {
    translation: {
      "clinica": "Clínica ApLIS",
      "medicos": "Médicos",
      "pacientes": "Pacientes",
      "mudar_idioma": "Idioma:",
      "titulo_medicos": "Gerenciamento de Médicos",
      "titulo_pacientes": "Gerenciamento de Pacientes",
      "cadastrar_medico": "Cadastrar Novo Médico",
      "editar_medico": "Editar Médico",
      "cadastrar_paciente": "Cadastrar Novo Paciente",
      "editar_paciente": "Editar Paciente",
      "nome": "Nome Completo",
      "nascimento": "Nascimento",
      "carteirinha": "Carteirinha",
      "acoes": "Ações",
      "salvar": "Salvar",
      "atualizar": "Atualizar",
      "cancelar": "Cancelar",
      "editar": "Editar",
      "excluir": "Excluir",
      "vazio_medicos": "Nenhum médico cadastrado ainda.",
      "vazio_pacientes": "Nenhum paciente cadastrado ainda.",
      "confirmar_exclusao": "Tem certeza que deseja excluir?"
    }
  },
  en: {
    translation: {
      "clinica": "ApLIS Clinic",
      "medicos": "Doctors",
      "pacientes": "Patients",
      "mudar_idioma": "Language:",
      "titulo_medicos": "Doctor Management",
      "titulo_pacientes": "Patient Management",
      "cadastrar_medico": "Register New Doctor",
      "editar_medico": "Edit Doctor",
      "cadastrar_paciente": "Register New Patient",
      "editar_paciente": "Edit Patient",
      "nome": "Full Name",
      "nascimento": "Birth Date",
      "carteirinha": "ID Card",
      "acoes": "Actions",
      "salvar": "Save",
      "atualizar": "Update",
      "cancelar": "Cancel",
      "editar": "Edit",
      "excluir": "Delete",
      "vazio_medicos": "No doctors registered yet.",
      "vazio_pacientes": "No patients registered yet.",
      "confirmar_exclusao": "Are you sure you want to delete this?"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "pt",
    fallbackLng: "pt",
    interpolation: { escapeValue: false }
  });

export default i18n;