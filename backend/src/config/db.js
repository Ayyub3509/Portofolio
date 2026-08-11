const mysql1 = require("mysdql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "portofolio_db",
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("database berhasil terhubung");
    }
});

module.exports = db;