const db = require('./src/db');
db.query('SELECT 1').then(() => {
    console.log('CONEXÃO SUCESSO');
    process.exit(0);
}).catch(e => {
    console.error('ERRO NA CONEXÃO:');
    console.error(e);
    process.exit(1);
});
