



const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Sabya@143",
  database: "beneficiation"
});

module.exports = db;


