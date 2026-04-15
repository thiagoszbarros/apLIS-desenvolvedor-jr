import React, { createContext, useState, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Doctors from './pages/Doctors';
import Patients from './pages/Patients';

// Contexto para Multi-linguagem
const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

const App = () => {
  const [language, setLanguage] = useState(localStorage.getItem('app_lang') || 'pt');

  const toggleLanguage = () => {
    const newLang = language === 'pt' ? 'en' : 'pt';
    setLanguage(newLang);
    localStorage.setItem('app_lang', newLang);
  };

  const translations = {
    pt: {
      doctors: 'Médicos',
      patients: 'Pacientes',
      manage_doctors: 'Gerencie o cadastro de médicos aqui.',
      manage_patients: 'Gerencie o cadastro de pacientes aqui.',
      add_doctor: 'Adicionar Médico',
      add_patient: 'Adicionar Paciente',
      edit_doctor: 'Editar Médico',
      edit_patient: 'Editar Paciente',
      name: 'Nome',
      crm: 'CRM',
      uf: 'UF',
      birth: 'Nasc.',
      card: 'Carteirinha',
      cpf: 'CPF',
      actions: 'Ações',
      prev: 'Anterior',
      next: 'Próximo',
      loading: 'Carregando...',
      success_doctor: 'Médico processado com sucesso!',
      success_patient: 'Paciente processado com sucesso!',
      success_deleted: 'Registro excluído com sucesso!',
      save: 'Salvar',
      cancel: 'Cancelar',
      delete_confirm: 'Deseja realmente excluir este registro?',
      yes: 'Sim, excluir',
      no: 'Não, cancelar',
      sort_by: 'Ordenar por'
    },
    en: {
      doctors: 'Doctors',
      patients: 'Patients',
      manage_doctors: 'Manage doctor registrations here.',
      manage_patients: 'Manage patient registrations here.',
      add_doctor: 'Add Doctor',
      add_patient: 'Add Patient',
      edit_doctor: 'Edit Doctor',
      edit_patient: 'Edit Patient',
      name: 'Name',
      crm: 'CRM',
      uf: 'UF',
      birth: 'Birth',
      card: 'Card Id',
      cpf: 'SSN/CPF',
      actions: 'Actions',
      prev: 'Previous',
      next: 'Next',
      loading: 'Loading...',
      success_doctor: 'Doctor processed successfully!',
      success_patient: 'Patient processed successfully!',
      success_deleted: 'Record deleted successfully!',
      save: 'Save',
      cancel: 'Cancel',
      delete_confirm: 'Are you sure you want to delete this record?',
      yes: 'Yes, delete',
      no: 'No, cancel',
      sort_by: 'Sort by'
    }
  };

  const t = translations[language];

  // Sistema de Toast
  const [toast, setToast] = useState(null);
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, showToast }}>
      <Router>
        <div className="app-container" style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
          <main style={{ 
            flex: 1, 
            padding: '2rem', 
            backgroundColor: 'var(--bg-main)',
            transition: 'all 0.3s ease'
          }}>
            <Routes>
              <Route path="/doctors" element={<Doctors />} />
              <Route path="/patients" element={<Patients />} />
              <Route path="/" element={<Navigate to="/doctors" />} />
            </Routes>
          </main>

          <AnimatePresence>
            {toast && (
              <motion.div 
                initial={{ opacity: 0, y: 50 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: 50 }}
                style={{
                  position: 'fixed', bottom: '2rem', right: '2rem',
                  padding: '1rem 2rem', borderRadius: '12px',
                  backgroundColor: 'var(--accent)', color: '#000',
                  fontWeight: 'bold', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.4)',
                  zIndex: 1000
                }}
              >
                {toast}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Router>
    </LanguageContext.Provider>
  );
};

export default App;
