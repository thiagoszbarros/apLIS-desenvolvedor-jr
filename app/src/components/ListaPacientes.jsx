import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "./Button";
import { FormPaciente } from "./FormPaciente";
import { pacientesService } from "../services/pacientes";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";
import { FaTrash, FaEdit, FaPlus } from "react-icons/fa";

export function ListaPacientes() {
  const { t } = useTranslation();
  const [pacientes, setPacientes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPaciente, setEditingPaciente] = useState(null);

  useEffect(() => {
    fetchPacientes();
  }, []);

  const fetchPacientes = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await pacientesService.obterTodos();
      setPacientes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddPaciente = async (formData) => {
    try {
      const resultado = await pacientesService.criar(formData);
      setPacientes([...pacientes, resultado.paciente]);
      setOpenDialog(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEditPaciente = async (formData) => {
    try {
      if (editingPaciente?.id) {
        await pacientesService.atualizar(editingPaciente.id, formData);
        setPacientes(
          pacientes.map((p) => (p.id === editingPaciente.id ? formData : p)),
        );
        setEditingPaciente(null);
        setOpenDialog(false);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeletePaciente = async (id) => {
    if (window.confirm(t("common.confirmacao"))) {
      try {
        await pacientesService.deletar(id);
        setPacientes(pacientes.filter((p) => p.id !== id));
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const handleEditClick = (paciente) => {
    setEditingPaciente(paciente);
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
            {t("pacientes.lista")}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Gerencie todos os pacientes do sistema
          </p>
        </div>
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingPaciente(null)} size="lg">
              <FaPlus size={18} />
              {t("pacientes.criar")}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingPaciente ? t("pacientes.editar") : t("pacientes.criar")}
              </DialogTitle>
              <DialogDescription>
                {editingPaciente
                  ? `${t("pacientes.editar")} ${editingPaciente.nome}`
                  : t("pacientes.adicionar")}
              </DialogDescription>
            </DialogHeader>
            <FormPaciente
              onSubmit={
                editingPaciente ? handleEditPaciente : handleAddPaciente
              }
              paciente={editingPaciente}
              onClose={() => {
                setOpenDialog(false);
                setEditingPaciente(null);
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

      {pacientes.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-lg border border-dashed border-slate-300">
          <div className="text-5xl mb-4">🏥</div>
          <p className="text-slate-600 font-medium">
            {t("pacientes.naoEncontrado")}
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Comece adicionando um novo paciente
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    {t("pacientes.nome")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    {t("pacientes.dataNascimento")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    {t("pacientes.carteirinha")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">
                    {t("pacientes.cpf")}
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-900">
                    {t("common.atualizar")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {pacientes.map((paciente) => (
                  <tr
                    key={paciente.id}
                    className="hover:bg-green-50/50 transition-colors duration-150"
                  >
                    <td className="px-6 py-4 text-slate-900 font-medium">
                      {paciente.nome}
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm">
                      {paciente.dataNascimento
                        ? paciente.dataNascimento.split("T")[0]
                        : ""}
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-mono text-sm">
                      {paciente.carteirinha}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        {paciente.cpf}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex gap-2 justify-center">
                      <Button
                        onClick={() => handleEditClick(paciente)}
                        size="sm"
                        variant="outline"
                        title={t("pacientes.editar")}
                      >
                        <FaEdit size={14} />
                      </Button>
                      <Button
                        onClick={() => handleDeletePaciente(paciente.id)}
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
