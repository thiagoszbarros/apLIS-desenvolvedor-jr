const db = require('./src/db');
db.query('DESCRIBE pacientes').then(([rows]) => {
    console.log(rows);
    process.exit(0);
}).catch(e => {
    console.error(e);
    process.exit(1);
});
