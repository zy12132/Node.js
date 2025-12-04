import mysql from 'mysql2'

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '123456',
  database: 'mp',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default db