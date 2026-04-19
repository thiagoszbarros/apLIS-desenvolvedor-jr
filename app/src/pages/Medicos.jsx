import { useState, useEffect } from "react";
import { apiMedicos } from "../services/api";
import { useTranslation } from "react-i18next"; // <-- Importado
import { Pencil, Trash2, FolderOpen } from "lucide-react";

const Medicos = () => {
  const { t, i18n } = useTranslation(); // <-- Inicializado
  const [medicos, setMedicos] = useState([]);
  const [idEditando, setIdEditando] = useState(null);
  const [nome, setNome] = useState("");
  const [crm, setCrm] = useState("");
  const [ufcrm, setUfcrm] = useState("");

  const carregarMedicos = async () => {
    try {
      const response = await apiMedicos.get("/medicos");
      setMedicos(response.data);
    } catch (error) {
      console.error("Erro ao buscar médicos:", error);
    }
  };

  useEffect(() => {
    carregarMedicos();
  }, []);

  const limparFormulario = () => {
    setIdEditando(null);
    setNome("");
    setCrm("");
    setUfcrm("");
  };

  const handleSalvar = async (e) => {
    e.preventDefault();
    try {
      let response;
      if (idEditando) {
        response = await apiMedicos.put(`/medicos/${idEditando}`, {
          nome,
          CRM: crm,
          UFCRM: ufcrm,
        });
      } else {
        response = await apiMedicos.post("/medicos", {
          nome,
          CRM: crm,
          UFCRM: ufcrm,
        });
      }

      // O alerta agora exibe a resposta enviada pelo próprio backend!
      alert(response.data);

      limparFormulario();
      carregarMedicos();
    } catch (error) {
      // Se der erro, mostra a mensagem de erro que veio do backend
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

  const handleEditar = (medico) => {
    setIdEditando(medico.id);
    setNome(medico.nome);
    setCrm(medico.CRM);
    setUfcrm(medico.UFCRM);
  };

  const handleExcluir = async (id) => {
    if (window.confirm(t("confirmar_exclusao"))) {
      try {
        const response = await apiMedicos.delete(`/medicos/${id}`);
        alert(response.data); // Mensagem vem do backend
        carregarMedicos();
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

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-800">
        {t("titulo_medicos")}
      </h2>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          {idEditando ? t("editar_medico") : t("cadastrar_medico")}
        </h3>
        <form onSubmit={handleSalvar} className="flex gap-4 items-end">
          <div className="flex-1">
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
          <div className="w-48">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              CRM
            </label>
            <input
              type="text"
              required
              value={crm}
              onChange={(e) => setCrm(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
          <div className="w-24">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              UF
            </label>
            <input
              type="text"
              required
              maxLength="2"
              value={ufcrm}
              onChange={(e) => setUfcrm(e.target.value.toUpperCase())}
              className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="flex gap-2">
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
                CRM
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                UF
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                {t("acoes")}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {medicos.length > 0 ? (
              medicos.map((medico) => (
                <tr
                  key={medico.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {medico.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {medico.nome}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {medico.CRM}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {medico.UFCRM}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center font-medium flex justify-center gap-3">
                    <button
                      onClick={() => handleEditar(medico)}
                      title={t("editar")}
                      className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors cursor-pointer"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleExcluir(medico.id)}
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
                <td colSpan="5" className="px-6 py-16 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-500">
                    <div className="bg-gray-50 p-4 rounded-full mb-4 ring-8 ring-gray-50/50">
                      <FolderOpen className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-base font-medium text-gray-900 mb-1">
                      {t("vazio_medicos")}
                    </p>
                    <p className="text-sm text-gray-500">
                      {i18n.language === "en"
                        ? "Use the form above to register the first doctor."
                        : "Use o formulário acima para cadastrar o primeiro médico."}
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

export default Medicos;
