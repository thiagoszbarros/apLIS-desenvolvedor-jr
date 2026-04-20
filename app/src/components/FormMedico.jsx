import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "./Button";
import { Input } from "./Input";

export function FormMedico({ onSubmit, medico = null, onClose }) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    nome: "",
    crm: "",
    ufcrm: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (medico) {
      setFormData(medico);
    }
  }, [medico]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Ajustar os nomes dos campos para maiúsculo conforme esperado pela API
      const apiData = {
        nome: formData.nome,
        CRM: formData.crm,
        UFCRM: formData.ufcrm,
      };
      await onSubmit(apiData);
      setFormData({ nome: "", crm: "", ufcrm: "" });
      onClose?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {t("medicos.nome")}
        </label>
        <Input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          placeholder={t("medicos.nome")}
          required
          className="h-11"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {t("medicos.crm")}
        </label>
        <Input
          type="text"
          name="crm"
          value={formData.crm}
          onChange={handleChange}
          placeholder={t("medicos.crm")}
          required
          className="h-11"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {t("medicos.ufcrm")}
        </label>
        <Input
          type="text"
          name="ufcrm"
          value={formData.ufcrm}
          onChange={handleChange}
          placeholder="CE, SP, RJ..."
          required
          maxLength="2"
          className="h-11"
        />
      </div>

      <div className="flex gap-3 justify-end pt-6 border-t border-slate-200">
        <Button type="button" onClick={onClose} variant="outline">
          {t("common.cancelar")}
        </Button>
        <Button type="submit" disabled={loading} size="lg">
          {loading ? t("common.carregando") : t("common.salvar")}
        </Button>
      </div>
    </form>
  );
}
