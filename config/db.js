const mysql = require("mysql2");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "123456",
    database: "shopdb",
    port: 3306
});

module.exports = pool.promise();
