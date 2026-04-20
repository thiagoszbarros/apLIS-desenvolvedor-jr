import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "./Button";
import { Input } from "./Input";

export function FormPaciente({ onSubmit, paciente = null, onClose }) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    nome: "",
    dataNascimento: "",
    carteirinha: "",
    cpf: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (paciente) {
      setFormData({
        ...paciente,
        dataNascimento: paciente.dataNascimento
          ? paciente.dataNascimento.split("T")[0]
          : "",
      });
    }
  }, [paciente]);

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
      await onSubmit(formData);
      setFormData({ nome: "", dataNascimento: "", carteirinha: "", cpf: "" });
      onClose?.();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {t("pacientes.nome")}
        </label>
        <Input
          type="text"
          name="nome"
          value={formData.nome}
          onChange={handleChange}
          placeholder={t("pacientes.nome")}
          required
          className="h-11"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {t("pacientes.dataNascimento")}
        </label>
        <Input
          type="date"
          name="dataNascimento"
          value={formData.dataNascimento}
          onChange={handleChange}
          required
          className="h-11"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {t("pacientes.carteirinha")}
        </label>
        <Input
          type="text"
          name="carteirinha"
          value={formData.carteirinha}
          onChange={handleChange}
          placeholder={t("pacientes.carteirinha")}
          required
          className="h-11"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          {t("pacientes.cpf")}
        </label>
        <Input
          type="text"
          name="cpf"
          value={formData.cpf}
          onChange={handleChange}
          placeholder="12345678901"
          required
          maxLength="11"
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
