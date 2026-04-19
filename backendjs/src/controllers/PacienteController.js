const Paciente = require('../models/Paciente');

class PacienteController {
    
    // Função auxiliar que lê o cabeçalho e define o idioma das respostas
    static getMensagens(req) {
        const idioma = req.headers['accept-language'] || 'pt';
        
        if (idioma.includes('en')) {
            return {
                criado: "Patient successfully registered!",
                atualizado: "Patient successfully updated!",
                removido: "Patient successfully removed!",
                cpf_duplicado: "This CPF is already registered.",
                campos_obrigatorios: "All fields are required.",
                nao_encontrado: "Patient not found.",
                erro_servidor: "Internal server error."
            };
        }
        
        return {
            criado: "Paciente cadastrado com sucesso!",
            atualizado: "Paciente atualizado com sucesso!",
            removido: "Paciente excluído com sucesso!",
            cpf_duplicado: "Este CPF já está cadastrado no sistema.",
            campos_obrigatorios: "Todos os campos são obrigatórios.",
            nao_encontrado: "Paciente não encontrado.",
            erro_servidor: "Erro interno no servidor."
        };
    }

    static async listar(req, res) {
        const msg = PacienteController.getMensagens(req);
        try {
            const pacientes = await Paciente.ler();
            const pacientesFormatados = pacientes.map(p => ({
                id: p.id,
                nome: p.nome,
                dataNascimento: new Date(p.dataNascimento).toISOString().split('T')[0],
                carteirinha: p.carteirinha,
                cpf: p.cpf
            }));
            res.status(200).json(pacientesFormatados);
        } catch (error) {
            res.status(500).json({ mensagem: msg.erro_servidor });
        }
    }

    static async cadastrar(req, res) {
        const msg = PacienteController.getMensagens(req);
        const { nome, dataNascimento, carteirinha, cpf } = req.body;

        if (!nome || !dataNascimento || !carteirinha || !cpf) {
            return res.status(400).json({ mensagem: msg.campos_obrigatorios });
        }

        try {
            await Paciente.criar({ nome, dataNascimento, carteirinha, cpf });
            res.status(201).json(msg.criado); 
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ mensagem: msg.cpf_duplicado });
            }
            res.status(500).json({ mensagem: msg.erro_servidor });
        }
    }

    static async atualizar(req, res) {
        const msg = PacienteController.getMensagens(req);
        const { id } = req.params;
        const { nome, dataNascimento, carteirinha, cpf } = req.body;

        if (!nome || !dataNascimento || !carteirinha || !cpf) {
            return res.status(400).json({ mensagem: msg.campos_obrigatorios });
        }

        try {
            const result = await Paciente.atualizar(id, { nome, dataNascimento, carteirinha, cpf });
            if (result.affectedRows === 0) {
                return res.status(404).json({ mensagem: msg.nao_encontrado });
            }
            res.status(200).json(msg.atualizado);
        } catch (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ mensagem: msg.cpf_duplicado });
            }
            res.status(500).json({ mensagem: msg.erro_servidor });
        }
    }

    static async deletar(req, res) {
        const msg = PacienteController.getMensagens(req);
        const { id } = req.params;
        try {
            const result = await Paciente.deletar(id);
            if (result.affectedRows === 0) {
                return res.status(404).json({ mensagem: msg.nao_encontrado });
            }
            res.status(200).json(msg.removido);
        } catch (error) {
            res.status(500).json({ mensagem: msg.erro_servidor });
        }
    }
}

module.exports = PacienteController;