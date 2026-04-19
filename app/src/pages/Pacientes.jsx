import { useState, useEffect } from "react";
import { apiPacientes } from "../services/api";
import { useTranslation } from "react-i18next"; // <-- Hook do tradutor importado
import { Pencil, Trash2, FolderOpen } from "lucide-react";

const Pacientes = () => {
  const { t, i18n } = useTranslation(); // <-- Inicializado
  const [pacientes, setPacientes] = useState([]);

  const [idEditando, setIdEditando] = useState(null);
  const [nome, setNome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [carteirinha, setCarteirinha] = useState("");
  const [cpf, setCpf] = useState("");

  const carregarPacientes = async () => {
    try {
      const response = await apiPacientes.get("/pacientes");
      setPacientes(response.data);
    } catch (error) {
      console.error("Erro ao buscar pacientes:", error);
    }
  };

  useEffect(() => {
    carregarPacientes();
  }, []);

  const limparFormulario = () => {
    setIdEditando(null);
    setNome("");
    setDataNascimento("");
    setCarteirinha("");
    setCpf("");
  };

  const handleSalvar = async (e) => {
    e.preventDefault();
    try {
      const dadosPaciente = {
        nome,
        dataNascimento,
        carteirinha,
        cpf,
      };

      let response;
      if (idEditando) {
        response = await apiPacientes.put(
          `/pacientes/${idEditando}`,
          dadosPaciente,
        );
      } else {
        response = await apiPacientes.post("/pacientes", dadosPaciente);
      }

      // O alerta agora exibe a resposta enviada pelo próprio backend (que depois vamos traduzir lá)
      alert(response.data);

      limparFormulario();
      carregarPacientes();
    } catch (error) {
      console.error("Erro ao salvar:", error);
      // Pega a mensagem de erro que vem do backend
      if (
        error.response &&
        error.response.data &&
        error.response.data.mensagem
      ) {
        alert(error.response.data.mensagem);
      } else {
        alert("Erro no servidor.");
      }
    }
  };

  const handleEditar = (paciente) => {
    setIdEditando(paciente.id);
    setNome(paciente.nome);
    setDataNascimento(paciente.dataNascimento);
    setCarteirinha(paciente.carteirinha);
    setCpf(paciente.cpf);
  };

  const handleExcluir = async (id) => {
    if (window.confirm(t("confirmar_exclusao"))) {
      try {
        const response = await apiPacientes.delete(`/pacientes/${id}`);
        alert(response.data); // Mensagem vem do backend
        carregarPacientes();
      } catch (error) {
        if (
          error.response &&
          error.response.data &&
          error.response.data.mensagem
        ) {
          alert(error.response.data.mensagem);
        }
      }
    }
  };

  const formatarData = (dataIso) => {
    if (!dataIso) return "";
    const [ano, mes, dia] = dataIso.split("-");
    return `${dia}/${mes}/${ano}`;
  };

  return (
    <div className="space-y-6">
      {/* Título traduzido */}
      <h2 className="text-3xl font-bold text-gray-800">
        {t("titulo_pacientes")}
      </h2>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          {idEditando ? t("editar_paciente") : t("cadastrar_paciente")}
        </h3>
        <form
          onSubmit={handleSalvar}
          className="flex flex-wrap gap-4 items-end"
        >
          <div className="flex-1 min-w-50">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              {t("nome")}
            </label>
            <input
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div className="w-40">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              {t("nascimento")}
            </label>
            <input
              type="date"
              required
              value={dataNascimento}
              onChange={(e) => setDataNascimento(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none text-gray-700"
            />
          </div>
          <div className="w-48">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              {t("carteirinha")}
            </label>
            <input
              type="text"
              required
              value={carteirinha}
              onChange={(e) => setCarteirinha(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div className="w-48">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              CPF
            </label>
            <input
              type="text"
              required
              maxLength="11"
              value={cpf}
              onChange={(e) => setCpf(e.target.value.replace(/\D/g, ""))}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex gap-2 w-full sm:w-auto mt-2">
            <button
              type="submit"
              className={`${idEditando ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"} text-white px-6 py-2 rounded-md transition-colors font-medium cursor-pointer`}
            >
              {idEditando ? t("atualizar") : t("salvar")}
            </button>

            {idEditando && (
              <button
                type="button"
                onClick={limparFormulario}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors font-medium cursor-pointer"
              >
                {t("cancelar")}
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t("nome")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t("nascimento")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t("carteirinha")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                CPF
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t("acoes")}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {pacientes.length > 0 ? (
              pacientes.map((paciente) => (
                <tr
                  key={paciente.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {paciente.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {paciente.nome}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatarData(paciente.dataNascimento)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {paciente.carteirinha}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {paciente.cpf}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center font-medium flex justify-center gap-3">
                    <button
                      onClick={() => handleEditar(paciente)} // (ou paciente)
                      title={t("editar")}
                      className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleExcluir(paciente.id)} // (ou paciente.id)
                      title={t("excluir")}
                      className="p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-500">
                    <div className="bg-gray-50 p-4 rounded-full mb-4 ring-8 ring-gray-50/50">
                      <FolderOpen className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-base font-medium text-gray-900 mb-1">
                      {t("vazio_pacientes")}
                    </p>
                    <p className="text-sm text-gray-500">
                      {i18n.language === "en"
                        ? "Use the form above to register the first patient."
                        : "Use o formulário acima para cadastrar o primeiro paciente."}
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Pacientes;
