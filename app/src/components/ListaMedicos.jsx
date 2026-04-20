import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "./Button";
import { FormMedico } from "./FormMedico";
import { medicosService } from "../services/medicos";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";

export function ListaMedicos() {
  const { t } = useTranslation();
  const [medicos, setMedicos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingMedico, setEditingMedico] = useState(null);

  useEffect(() => {
    fetchMedicos();
  }, []);

  const fetchMedicos = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await medicosService.obterTodos();
      setMedicos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMedico = async (formData) => {
    try {
      const resultado = await medicosService.criar(formData);
      // A API retorna apenas {message, id}, então construímos o objeto completo
      const novoMedico = {
        id: resultado.id,
        nome: formData.nome,
        CRM: formData.CRM,
        UFCRM: formData.UFCRM,
      };
      setMedicos([...medicos, novoMedico]);
      setOpenDialog(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEditMedico = async (formData) => {
    try {
      if (editingMedico?.id) {
        await medicosService.atualizar(editingMedico.id, formData);
        // Atualizar com os dados corretos (CRM e UFCRM maiúsculos)
        const medicoAtualizado = {
          ...editingMedico,
          nome: formData.nome,
          CRM: formData.CRM,
          UFCRM: formData.UFCRM,
        };
        setMedicos(
          medicos.map((m) =>
            m.id === editingMedico.id ? medicoAtualizado : m,
          ),
        );
        setEditingMedico(null);
        setOpenDialog(false);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteMedico = async (id) => {
    if (window.confirm(t("common.confirmacao"))) {
      try {
        await medicosService.deletar(id);
        setMedicos(medicos.filter((m) => m.id !== id));
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const handleEditClick = (medico) => {
    setEditingMedico(medico);
    setOpenDialog(true);
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-slate-600 font-medium">
            {t("common.carregando")}
          </p>
        </div>
      </div>
    );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">
            {t("medicos.lista")}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Gerencie todos os médicos do sistema
          </p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingMedico(null)} size="lg">
              <FaPlus size={18} />
              {t("medicos.criar")}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingMedico ? t("medicos.editar") : t("medicos.criar")}
              </DialogTitle>
              <DialogDescription>
                {editingMedico
                  ? `${t("medicos.editar")} ${editingMedico.nome}`
                  : t("medicos.adicionar")}
              </DialogDescription>
            </DialogHeader>
            <FormMedico
              onSubmit={editingMedico ? handleEditMedico : handleAddMedico}
              medico={editingMedico}
              onClose={() => {
                setOpenDialog(false);
                setEditingMedico(null);
              }}
            />
          </DialogContent>
        </Dialog>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-800 rounded-lg border border-red-200 border-l-4 border-l-red-600 flex items-start">
          <span className="text-lg mr-3">⚠️</span>
          <div>
            <p className="font-semibold">Erro</p>
            <p className="text-sm mt-1">{error}</p>
          </div>
        </div>
      )}

      {medicos.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-lg border border-dashed border-slate-300">
          <div className="text-5xl mb-4">👨‍⚕️</div>
          <p className="text-slate-600 font-medium">
            {t("medicos.naoEncontrado")}
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Comece adicionando um novo médico
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    {t("medicos.nome")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    {t("medicos.crm")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    {t("medicos.ufcrm")}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-900">
                    {t("common.atualizar")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {medicos.map((medico) => (
                  <tr
                    key={medico.id}
                    className="hover:bg-blue-50/50 transition-colors duration-150"
                  >
                    <td className="px-6 py-4 text-slate-900 font-medium">
                      {medico.nome}
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-mono text-sm">
                      {medico.CRM}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                        {medico.UFCRM}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2 justify-center">
                      <Button
                        onClick={() => handleEditClick(medico)}
                        size="sm"
                        variant="outline"
                        title={t("medicos.editar")}
                      >
                        <FaEdit size={14} />
                      </Button>
                      <Button
                        onClick={() => handleDeleteMedico(medico.id)}
                        size="sm"
                        variant="destructive"
                        title={t("common.deletar")}
                      >
                        <FaTrash size={14} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
