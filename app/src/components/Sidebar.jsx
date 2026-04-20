import React from "react";
import { useTranslation } from "react-i18next";
import { FaUserMd, FaUserInjured } from "react-icons/fa";
import { Button } from "./Button";
import { cn } from "../utils/cn";

export function Sidebar({ activeTab, setActiveTab, onChangeLanguage }) {
  const { t, i18n } = useTranslation();

  return (
    <aside className="w-64 bg-slate-950 text-white h-screen flex flex-col shadow-2xl border-r border-slate-800">
      <div className="p-6 border-b border-slate-800 bg-gradient-to-b from-slate-900 to-slate-950">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
          Clínica
        </h1>
        <p className="text-xs text-slate-400 mt-2 font-medium">
          Sistema de Gerenciamento
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <div className="space-y-2">
          <button
            onClick={() => setActiveTab("medicos")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200",
              activeTab === "medicos"
                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/50"
                : "text-slate-300 hover:bg-slate-800 hover:text-white",
            )}
          >
            <FaUserMd size={20} />
            <span>{t("nav.medicos")}</span>
          </button>

          <button
            onClick={() => setActiveTab("pacientes")}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200",
              activeTab === "pacientes"
                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/50"
                : "text-slate-300 hover:bg-slate-800 hover:text-white",
            )}
          >
            <FaUserInjured size={20} />
            <span>{t("nav.pacientes")}</span>
          </button>
        </div>
      </nav>

      <div className="p-3 border-t border-slate-800 bg-slate-900/50">
        <Button
          onClick={onChangeLanguage}
          variant="outline"
          className="w-full justify-center text-black hover:text-white"
        >
          {i18n.language === "pt-BR" ? "🇺🇸 English" : "🇧🇷 Português"}
        </Button>
      </div>
    </aside>
  );
}
