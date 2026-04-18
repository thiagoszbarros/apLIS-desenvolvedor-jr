import React from "react";
import './CriacaoPacientes.css'
import { useNavigate } from "react-router-dom";
import PacientesLogica from '../../../backendjs/src/PacientesLogica.js'

export default function cadastro_pacientes() {
    //Delay entre uma tela e outra
    const navigate = useNavigate();
    const delay = (rota) => {
        setTimeout(() => {
            navigate(rota);
        }, 500);
    }
    //Funçoes usadas do Back no Front
    const {
        nome, setNome,
        data_de_nascimento, setDatanasc,
        carteirinha, setCarteirinha,
        cpf, setCpf,
        handleCadastro,
        listaPacientes,
        buscarPacientes,
        modoEdicao, setModoEdicao,
        idSelecionado, setIdSelecionado,
        deletarPaciente, atualizarPaciente
    } = PacientesLogica();
    return (
        <div>
            {/*Forms para o cadastro de Pacientes
            O Id não esta incluso pois é auto preenchido no banco para evitar erro umano
             */}
            <h3>Gerenciamento De Pacientes</h3>
            <div id="divTotal">
                {!modoEdicao ? (

                    <form onSubmit={handleCadastro}>

                        <label className="lc">Nome do Paciente</label>
                        <input className="inpC" type="text" id="nome" placeholder="Insira o Nome" value={nome}
                            onChange={(e) => setNome(e.target.value)} />

                        <label className="lc" >Data de nascimento do Paciente</label>
                        <input className="inpC" type="date" id="idade" value={data_de_nascimento}
                            onChange={(e) => setDatanasc(e.target.value)} />

                        <label className="lc">Carteirinha do Paciente</label>
                        <input className="inpC" type="text" id="carteirinha" value={carteirinha}
                            onChange={(e) => setCarteirinha(e.target.value)} />

                        <label className="lc">CPF do Paciente</label>
                        <input className="inpC" maxLength="11" type="text" id="CPf_Paciente" value={cpf}
                            onChange={(e) => setCpf(e.target.value)} />
                        <div className="divbc">
                            <button type="submit" className="btnC">Cadastrar</button>
                            <button onClick={() => setModoEdicao(true)} className="btnC">Modo de Edição</button>
                            <button className="btnC" type="button" onClick={() => delay(-1)}>Voltar</button>
                        </div>
                    </form>
                ) :
                {/*Forms de atualização e delete do banco de dados dos Pacientes*/} 
                (
                    
                    <div id="form-edicao">
                        <h4>Painel de Edição/Exclusão</h4>

                        <label className="lc" >Selecione i ID do Paciente</label>

                        <input type="number" className="inpC" placeholder="Digite o ID para alterar/deletar" value={idSelecionado} onChange={(e) => setIdSelecionado(e.target.value)} />

                        <p>Prencnha os novos dados abaixo para atualizar</p>

                        <input type="text" className="inpC" placeholder="Novo Nome" value={nome} onChange={(e) => setNome(e.target.value)} />

                        <input type="date" className="inpC" placeholder="Nova Data de Nascimento" value={data_de_nascimento} onChange={(e) => setDatanasc(e.target.value)} />

                        <input type="text" className="inpC" placeholder="Nova Carteirinha do Paciente" value={carteirinha} onChange={(e) => setCarteirinha(e.target.value)} />

                        <input type="text" className="inpC" maxLength="11" placeholder="Novo CPF do Paciente" value={cpf} onChange={(e) => setCpf(e.target.value)} />

                        <div className="divbc">

                            <button className="btnC" onClick={atualizarPaciente}>Atualizar</button>
                            <button className="btnC" onClick={deletarPaciente}>Deletar</button>
                            <button className="btnC" onClick={() => setModoEdicao(false)}>Voltar ao Cadastro</button>
                            <button className="btnC" onClick={() => delay(-1)}>Voltar</button>
                        </div>
                    </div>

                )}



                {/*a exibição da lista de Pacientes*/}
                <div id="visualizar">
                    <h4>Lista de Pacientes</h4>
                    <button type="button" className="btnAtualizar" onClick={buscarPacientes}>Atualizar Lista</button>
                    <pre>
                        {JSON.stringify(listaPacientes, null, 2)}
                    </pre>
                </div>
            </div>
        </div>
    )
}                