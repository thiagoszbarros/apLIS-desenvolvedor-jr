import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Sidebar, ListaMedicos, ListaPacientes } from "./components";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("medicos");
  const { i18n } = useTranslation();

  const handleChangeLanguage = () => {
    const newLanguage = i18n.language === "pt-BR" ? "en-US" : "pt-BR";
    i18n.changeLanguage(newLanguage);
    localStorage.setItem("language", newLanguage);
  };

  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onChangeLanguage={handleChangeLanguage}
      />
      <main className="flex-1 overflow-auto">
        <div className="p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === "medicos" && <ListaMedicos />}
            {activeTab === "pacientes" && <ListaPacientes />}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
