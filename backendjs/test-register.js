const PacienteController = require('./src/controllers/PacienteController');
const mockReq = { 
    body: { 
        nome: 'Teste Integrado', 
        dataNascimento: '2000-01-01', 
        carteirinha: '99999', 
        cpf: '11122233344' 
    },
    headers: {} 
};
const mockRes = { 
    status: function(s) { 
        this.statusCode = s; 
        return this; 
    }, 
    json: function(j) { 
        console.log('STATUS:', this.statusCode || 200);
        console.log('RES:', JSON.stringify(j));
    } 
};

PacienteController.store(mockReq, mockRes).catch(e => {
    console.error('ERRO NO CONTROLLER:');
    console.error(e);
});
