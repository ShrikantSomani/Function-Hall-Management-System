const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: '127.0.0.1',
  user: 'halluser',
  password: 'HallPass123!',
  database: 'hallbooking',
  port: 3306
});

module.exports = connection;
