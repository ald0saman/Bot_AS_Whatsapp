const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "uK2#1Ox#*UW*Ca",
    database: "bot_as_whatsapp"
});

db.connect((err) => {
    if (err) {
        console.log("❌ Database gagal terhubung:", err);
        return;
    }
    console.log("✅ Database MySQL terhubung");
});

module.exports = db;