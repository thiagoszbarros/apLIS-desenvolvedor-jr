import { useState } from "react";
import { supabase } from "../../app/src/supabaseClient";

export default function PacientesLogica() {

    const [nome, setNome] = useState('');
    const [data_de_nascimento, setDatanasc] = useState('');
    const [carteirinha, setCarteirinha] = useState('');
    const [cpf, setCpf] = useState('');
    const[listaPacientes, setListaPacientes] = useState([]);
    const[idSelecionado, setIdSelecionado] = useState('');
    const[modoEdicao, setModoEdicao] = useState(false);



    // Garantir que oque foi escrito seja Salvo
    const handleCadastro = async (e) => {
        e.preventDefault();
        // funçoes de validação para garantir o envio correto das informaçoes
        if (!nome || !carteirinha || !cpf) {
            alert('Os campos Nome, Carteirinha e CPF são obrigatórios');
            return;
        }
        if(cpf.length !== 11){
            alert('Preencha o CPF corretamente')
            return;}

        const { data: pacienteExistente } = await supabase
            .from('Pacientes')
            .select('cpf')
            .eq('cpf', cpf)
            .maybeSingle();

        if (pacienteExistente) {
            alert('Este CPF já está cadastrado em outro Paciente');
            return;
        }
        // garantir que não haja cpfs duplicados
        const { error } = await supabase
            .from('Pacientes')
            .insert([{
                nome: nome,
                data_de_nascimento: data_de_nascimento === "" ? null : data_de_nascimento,
                carteirinha: carteirinha,
                cpf: cpf
            }]);
        // tratamento de erros
        if (error) {
            alert('Erro ao conectar com o banco de dados');
            console.log(error);
        } else {
            alert('Paciente cadastrado com sucesso!');
            // Limpa os estados
            setNome('');
            setCpf('');
            setCarteirinha('');
            setDataNasc('');
            buscarPacientes();
        }
    };
    //Função de Busca no Banco
    const buscarPacientes = async() => {
        const {data, error} = await supabase
        .from('Pacientes')
        .select('id, nome, data_de_nascimento, cpf, carteirinha');
    
        if(error){
            console.error(error.message)
        }else{
            setListaPacientes(data);
        }
    }
    //Função de Update

    const atualizarPaciente = async () => {
        if (!idSelecionado) return alert("Selecione um Id para atualizar")
        const dadosParaAtualizar = {};
    //Garantir que os dados do banco nao sejam alterados caso nao envie nenhuma informação
        if(nome !=="") dadosParaAtualizar.nome = nome
        if(data_de_nascimento !=="") dadosParaAtualizar.data_de_nascimento = data_de_nascimento
        if(carteirinha !=="") dadosParaAtualizar.carteirinha = carteirinha
        if(cpf !==""){
        //garantir que o cpf esteja com os exatos 11 digitos
            if (cpf.length !== 11) {
                alert('Preencha o CPF corretamente')
                return;
            }
            dadosParaAtualizar.cpf = cpf
        }
        //caso nao haja nenhum dado para ser atualiado
        if(Object.keys(dadosParaAtualizar).length === 0){
            return alert("Nenhum dado para atualizar")
        }
        const { error } = await supabase
            .from('Pacientes')
            .update(dadosParaAtualizar)
            .eq('id', idSelecionado);
        if (error) {
            alert("Erro ao atualizar o paciente");
            console.error(error.message);
        }
        else {
            alert('Paciente atualizado com sucesso!');
            buscarPacientes();

            setNome('');
            setCpf('');
            setCarteirinha('');
            setDataNasc('');
            setIdSelecionado('')
        }
    }

    //Função de Delete
    const deletarPaciente = async () => {
    if(!idSelecionado) return alert("Selecione um ID")

    const { error } = await supabase
        .from('Pacientes')
        .delete()
        .eq('id', idSelecionado);

    if (error) {
        alert("Erro ao deletar o paciente");
        console.error(error.message);
    }
    else {
        alert('Paciente deletado com sucesso!');
        buscarPacientes();
        setIdSelecionado('');
    }

    }   

    //Funções retornadas
    return {
        nome, setNome,
        data_de_nascimento, setDatanasc,
        carteirinha, setCarteirinha,
        cpf, setCpf,
        handleCadastro,
        listaPacientes,buscarPacientes,
        idSelecionado, setIdSelecionado,
        modoEdicao, setModoEdicao,
        atualizarPaciente, deletarPaciente
        
    };


}