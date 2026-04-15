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
  const [language, setLanguage] = useState('pt');

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'pt' ? 'en' : 'pt'));
  };

  const translations = {
    pt: {
      doctors: 'Médicos',
      patients: 'Pacientes',
      manage_doctors: 'Gerencie o cadastro de médicos aqui.',
      manage_patients: 'Gerencie o cadastro de pacientes aqui.',
      add_doctor: 'Adicionar Médico',
      add_patient: 'Adicionar Paciente',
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
      success_doctor: 'Médico criado com sucesso!',
      success_patient: 'Paciente criado com sucesso!',
      save: 'Salvar',
      cancel: 'Cancelar'
    },
    en: {
      doctors: 'Doctors',
      patients: 'Patients',
      manage_doctors: 'Manage doctor registrations here.',
      manage_patients: 'Manage patient registrations here.',
      add_doctor: 'Add Doctor',
      add_patient: 'Add Patient',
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
      success_doctor: 'Doctor created successfully!',
      success_patient: 'Patient created successfully!',
      save: 'Save',
      cancel: 'Cancel'
    }
  };

  const t = translations[language];

  // Sistema de Toast
  const [toast, setToast] = useState(null);
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, showToast }}>
      <Router>
        <div className="app-container" style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <main style={{ flex: 1, padding: '2rem', backgroundColor: 'var(--bg-main)' }}>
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
