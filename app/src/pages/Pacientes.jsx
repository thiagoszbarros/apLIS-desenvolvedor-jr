import { useState, useEffect } from 'react';
import { apiNode } from '../services/api';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next'; 

export default function Pacientes() {
    const { t } = useTranslation(); 

    const [pacientes, setPacientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalAberto, setModalAberto] = useState(false);
    const [pacienteAtual, setPacienteAtual] = useState({ id: '', nome: '', dataNascimento: '', carteirinha: '', cpf: '' });

    useEffect(() => {
        carregarPacientes();
    }, []);

    const carregarPacientes = async () => {
        try {
            const response = await apiNode.get('/pacientes');
            setPacientes(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            toast.error(t('erro_carregar_pacientes', 'Erro ao carregar pacientes.'));
        } finally {
            setLoading(false);
        }
    };

    const deletarPaciente = async (id) => {
        if(window.confirm(t('confirmar_exclusao', 'Tem certeza que deseja excluir?'))) {
            try {
                const res = await apiNode.delete(`/pacientes/${id}`);
                toast.success(res.data.message); 
                carregarPacientes();
            } catch (error) {
                toast.error(t('erro_remover', 'Erro ao remover.'));
            }
        }
    };

    const abrirModalNovo = () => {
        setPacienteAtual({ id: '', nome: '', dataNascimento: '', carteirinha: '', cpf: '' });
        setModalAberto(true);
    };

    const abrirModalEditar = (paciente) => {
        const dataFormatada = paciente.dataNascimento ? paciente.dataNascimento.split('T')[0] : '';
        
        setPacienteAtual({ 
            ...paciente, 
            dataNascimento: dataFormatada,
            cpf: formatarCPFVisual(paciente.cpf)
        });
        setModalAberto(true);
    };

    const fecharModal = () => {
        setModalAberto(false);
    };

    const formatarCPFVisual = (valor) => {
        if (!valor) return '';
        return valor
            .replace(/\D/g, '')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d)/, '$1.$2')
            .replace(/(\d{3})(\d{1,2})/, '$1-$2')
            .replace(/(-\d{2})\d+?$/, '$1');
    };

    const lidarComMudancaInput = (e) => {
        let { name, value } = e.target;
        
        if (name === 'cpf') {
            value = formatarCPFVisual(value);
        }
        
        setPacienteAtual({ ...pacienteAtual, [name]: value });
    };

    const salvarPaciente = async (e) => {
        e.preventDefault();
        
        const pacienteParaSalvar = {
            ...pacienteAtual,
            cpf: pacienteAtual.cpf.replace(/\D/g, '')
        };
        
        try {
            if (pacienteAtual.id) {
                const res = await apiNode.put(`/pacientes/${pacienteAtual.id}`, pacienteParaSalvar);
                toast.success(res.data.message); 
            } else {
                const res = await apiNode.post('/pacientes', pacienteParaSalvar);
                toast.success(res.data.message); 
            }
            fecharModal();
            carregarPacientes();
        } catch (error) {
            toast.error(t('erro_salvar', 'Erro ao salvar os dados.'));
        }
    };

    const formatarData = (dataIso) => {
        if (!dataIso) return '';
        const data = new Date(dataIso);
        return data.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
    };

    return (
        <div className="page-container">
            <div className="header-actions">
                <h2>{t('gestao_pacientes', 'Gestão de Pacientes')}</h2>
                <button className="btn-primary" onClick={abrirModalNovo}>{t('add_novo', '+ Adicionar Novo')}</button>
            </div>

            {loading ? (
                <p>{t('carregando', 'Carregando dados...')}</p>
            ) : (
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>{t('nome', 'Nome')}</th>
                            <th>{t('nascimento', 'Nascimento')}</th>
                            <th>{t('carteirinha', 'Carteirinha')}</th>
                            <th>CPF</th>
                            <th>{t('acoes', 'Ações')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pacientes.length === 0 ? (
                            <tr><td colSpan="6" style={{textAlign: 'center', padding: '20px'}}>{t('nenhum_paciente', 'Nenhum paciente encontrado')}</td></tr>
                        ) : (
                            pacientes.map(paciente => (
                                <tr key={paciente.id}>
                                    <td>{paciente.id}</td>
                                    <td>{paciente.nome}</td>
                                    <td>{formatarData(paciente.dataNascimento)}</td>
                                    <td>{paciente.carteirinha}</td>
                                    <td>{formatarCPFVisual(paciente.cpf)}</td>
                                    <td>
                                        <button className="btn-edit" onClick={() => abrirModalEditar(paciente)}>{t('editar', 'Editar')}</button>
                                        <button className="btn-delete" onClick={() => deletarPaciente(paciente.id)}>{t('excluir', 'Excluir')}</button>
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
                        <h3>{pacienteAtual.id ? t('editar_paciente', 'Editar Paciente') : t('novo_paciente', 'Novo Paciente')}</h3>
                        
                        <form onSubmit={salvarPaciente}>
                            <div className="form-group">
                                <label>{t('nome_completo', 'Nome Completo')}</label>
                                <input type="text" name="nome" value={pacienteAtual.nome} onChange={lidarComMudancaInput} required className="form-control" />
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label>{t('data_nascimento', 'Data de Nascimento')}</label>
                                    <input type="date" name="dataNascimento" value={pacienteAtual.dataNascimento} onChange={lidarComMudancaInput} required className="form-control" />
                                </div>
                                <div className="form-group">
                                    <label>CPF</label>
                                    <input type="text" name="cpf" value={pacienteAtual.cpf} onChange={lidarComMudancaInput} required maxLength="14" className="form-control" placeholder="000.000.000-00" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>{t('numero_carteirinha', 'Número da Carteirinha')}</label>
                                <input type="text" name="carteirinha" value={pacienteAtual.carteirinha} onChange={lidarComMudancaInput} required className="form-control" />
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