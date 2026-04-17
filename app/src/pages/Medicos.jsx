import { useState, useEffect } from 'react';
import { apiPhp } from '../services/api';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next'; 

export default function Medicos() {
    const { t } = useTranslation(); 
    
    const [medicos, setMedicos] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const [modalAberto, setModalAberto] = useState(false);
    const [medicoAtual, setMedicoAtual] = useState({ id: '', nome: '', CRM: '', UFCRM: '' });

    useEffect(() => {
        carregarMedicos();
    }, []);

    const carregarMedicos = async () => {
        try {
            const response = await apiPhp.get('/medicos');
            setMedicos(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            toast.error(t('erro_carregar_medicos', 'Erro ao carregar médicos.')); 
        } finally {
            setLoading(false);
        }
    };

    const deletarMedico = async (id) => {
        if(window.confirm(t('confirmar_exclusao', 'Tem certeza que deseja excluir?'))) {
            try {
                await apiPhp.delete(`/medicos?id=${id}`);
                carregarMedicos();
            } catch (error) {
                toast.error(t('erro_remover', 'Erro ao remover.'));
            }
        }
    };

    // --- LÓGICA DO MODAL ---

    const abrirModalNovo = () => {
        setMedicoAtual({ id: '', nome: '', CRM: '', UFCRM: '' }); 
        setModalAberto(true);
    };

    const abrirModalEditar = (medico) => {
        setMedicoAtual(medico); 
        setModalAberto(true);
    };

    const fecharModal = () => {
        setModalAberto(false);
    };

    const lidarComMudancaInput = (e) => {
        const { name, value } = e.target;
        setMedicoAtual({ ...medicoAtual, [name]: value });
    };

    const salvarMedico = async (e) => {
        e.preventDefault(); 
        
        try {
            if (medicoAtual.id) {
                // Se tem ID, é Edição (PUT)
                const res = await apiPhp.put('/medicos', medicoAtual);
                toast.success(res.data.message); 
            } else {
                // Se não tem ID, é Novo (POST)
                const res = await apiPhp.post('/medicos', medicoAtual);
                toast.success(res.data.message); 
            }
            fecharModal();
            carregarMedicos(); 
        } catch (error) {
            toast.error(t('erro_salvar', 'Erro ao salvar os dados.'));
        }
    };

    return (
        <div className="page-container">
            <div className="header-actions">
                <h2>{t('gestao_medicos', 'Gestão de Médicos')}</h2>
                <button className="btn-primary" onClick={abrirModalNovo}>{t('add_novo')}</button>
            </div>

            {loading ? (
                <p>{t('carregando', 'Carregando dados...')}</p>
            ) : (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>{t('nome')}</th>
                            <th>CRM</th>
                            <th>{t('uf_estado', 'UF')}</th>
                            <th>{t('acoes')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {medicos.length === 0 ? (
                            <tr><td colSpan="5" style={{textAlign: 'center', padding: '20px'}}>{t('nenhum_medico', 'Nenhum médico encontrado')}</td></tr>
                        ) : (
                            medicos.map(medico => (
                                <tr key={medico.id}>
                                    <td>{medico.id}</td>
                                    <td>{medico.nome}</td>
                                    <td>{medico.CRM}</td>
                                    <td>{medico.UFCRM}</td>
                                    <td>
                                        <button className="btn-edit" onClick={() => abrirModalEditar(medico)}>{t('editar')}</button>
                                        <button className="btn-delete" onClick={() => deletarMedico(medico.id)}>{t('excluir')}</button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            )}

            {modalAberto && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>{medicoAtual.id ? t('editar_medico', 'Editar Médico') : t('novo_medico', 'Novo Médico')}</h3>
                        
                        <form onSubmit={salvarMedico}>
                            <div className="form-group">
                                <label>{t('nome_completo', 'Nome Completo')}</label>
                                <input 
                                    type="text" 
                                    name="nome" 
                                    value={medicoAtual.nome} 
                                    onChange={lidarComMudancaInput} 
                                    required 
                                    className="form-control"
                                />
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label>CRM</label>
                                    <input 
                                        type="text" 
                                        name="CRM" 
                                        value={medicoAtual.CRM} 
                                        onChange={lidarComMudancaInput} 
                                        required 
                                        className="form-control"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>{t('uf_estado', 'UF (Estado)')}</label>
                                    <input 
                                        type="text" 
                                        name="UFCRM" 
                                        value={medicoAtual.UFCRM} 
                                        onChange={lidarComMudancaInput} 
                                        required 
                                        maxLength="2"
                                        className="form-control"
                                    />
                                </div>
                            </div>

                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={fecharModal}>{t('cancelar', 'Cancelar')}</button>
                                <button type="submit" className="btn-primary">{t('salvar', 'Salvar')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}