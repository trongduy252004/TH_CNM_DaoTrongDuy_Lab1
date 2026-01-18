const mysql = require('mysql2');
const pool = mysql.createPool({
    host: 'localhost', // Vì map port 3306 ra localhost [cite: 76]
    user: 'root',
    password: '123456',
    database: 'shopdb'
});
module.exports = pool.promise();