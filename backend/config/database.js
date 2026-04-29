const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host:     process.env.DB_HOST || "localhost",
  user:     process.env.DB_USER || "root",
  password: process.env.DB_PASS || "sua_senha_aqui",
  database: process.env.DB_NAME || "reusofacil",
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;