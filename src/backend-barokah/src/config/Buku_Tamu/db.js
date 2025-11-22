// file: src/config/db.js

// Membuat objek koneksi ke database MySQL Anda
const connection = mysql.createConnection({
  host: 'localhost',          // Alamat server MySQL (biasanya localhost)
  user: 'root',               // Username default untuk XAMPP
  password: '',               // Password default untuk XAMPP adalah kosong
  database: 'barokah_tour' // Nama database yang Anda buat
});

const mysql = require("mysql2"); // Menggunakan library mysql2 versi standar (callback)
const dotenv = require("dotenv");

dotenv.config();

const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

pool.getConnection((err, connection) => {
    if (err) {
        console.error("❌ Gagal terhubung ke database:", err.message);
        return;
    }
    console.log("✅ Berhasil terhubung ke database MySQL!");
    connection.release();
});

module.exports = pool.promise();