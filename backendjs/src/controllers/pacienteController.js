const db = require('../config/database');

// Dicionário de traduções do backend
const getMensagem = (chave, req) => {
    // Lê o header enviado pelo React. Se tiver 'en', usa inglês, senão o padrão é 'pt'
    const lang = req.headers['accept-language']?.includes('en') ? 'en' : 'pt';
    
    const mensagens = {
        pt: {
            erro_listar: 'Erro ao listar pacientes',
            incompleto: 'Dados incompletos',
            criado: 'Paciente criado com sucesso',
            erro_criar: 'Erro ao criar paciente',
            atualizado: 'Paciente atualizado com sucesso',
            erro_atualizar: 'Erro ao atualizar paciente',
            deletado: 'Paciente removido com sucesso',
            erro_deletar: 'Erro ao remover paciente'
        },
        en: {
            erro_listar: 'Error listing patients',
            incompleto: 'Incomplete data',
            criado: 'Patient created successfully',
            erro_criar: 'Error creating patient',
            atualizado: 'Patient updated successfully',
            erro_atualizar: 'Error updating patient',
            deletado: 'Patient removed successfully',
            erro_deletar: 'Error removing patient'
        }
    };

    return mensagens[lang][chave] || mensagens['pt'][chave];
};

const pacienteController = {
    // GET /api/v1/pacientes
    listar: async (req, res) => {
        try {
            const [rows] = await db.query('SELECT * FROM pacientes');
            res.status(200).json(rows);
        } catch (error) {
            res.status(500).json({ message: getMensagem('erro_listar', req), error });
        }
    },

    // POST /api/v1/pacientes
    criar: async (req, res) => {
        const { nome, dataNascimento, carteirinha, cpf } = req.body;

        if (!nome || !dataNascimento || !carteirinha || !cpf) {
            return res.status(400).json({ message: getMensagem('incompleto', req) });
        }

        try {
            await db.query(
                'INSERT INTO pacientes (nome, dataNascimento, carteirinha, cpf) VALUES (?, ?, ?, ?)',
                [nome, dataNascimento, carteirinha, cpf]
            );
            res.status(201).json({ message: getMensagem('criado', req) });
        } catch (error) {
            res.status(500).json({ message: getMensagem('erro_criar', req), error });
        }
    },

    // PUT /api/v1/pacientes/:id
    atualizar: async (req, res) => {
        const { id } = req.params;
        const { nome, dataNascimento, carteirinha, cpf } = req.body;

        if (!nome || !dataNascimento || !carteirinha || !cpf) {
            return res.status(400).json({ message: getMensagem('incompleto', req) });
        }

        try {
            await db.query(
                'UPDATE pacientes SET nome = ?, dataNascimento = ?, carteirinha = ?, cpf = ? WHERE id = ?',
                [nome, dataNascimento, carteirinha, cpf, id]
            );
            res.status(200).json({ message: getMensagem('atualizado', req) });
        } catch (error) {
            res.status(500).json({ message: getMensagem('erro_atualizar', req), error });
        }
    },

    // DELETE /api/v1/pacientes/:id
    deletar: async (req, res) => {
        const { id } = req.params;

        try {
            await db.query('DELETE FROM pacientes WHERE id = ?', [id]);
            res.status(200).json({ message: getMensagem('deletado', req) });
        } catch (error) {
            res.status(500).json({ message: getMensagem('erro_deletar', req), error });
        }
    }
};

module.exports = pacienteController;