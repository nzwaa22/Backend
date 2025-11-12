// ===========================================================
// Backend API Hidroponik - Ambil data dari MySQL
// ===========================================================
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi Database
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'hidroponik'
});

// Endpoint: ambil semua data sensor
app.get('/api/data_sensor', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM data_sensor ORDER BY ID DESC');
    res.json(rows);
  } catch (err) {
    console.error('❌ Gagal ambil data:', err);
    res.status(500).json({ message: 'Gagal mengambil data sensor' });
  }
});

// Jalankan server
const PORT = 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server API berjalan di http://localhost:${PORT}/api/data_sensor`);
});
