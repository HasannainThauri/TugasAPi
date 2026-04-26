const express = require('express');
const { Sequelize, DataTypes } = require('sequelize');

const app = express();
app.use(express.json());

// Setup Database sederhana
const db = new Sequelize({ dialect: 'sqlite', storage: './tugas.sqlite' });

// Buat Tabel Mahasiswa
const Mahasiswa = db.define('Mahasiswa', {
    nama: DataTypes.STRING,
    nim: DataTypes.STRING
});

// Sinkronkan Tabel
db.sync().then(() => console.log('Database Siap!'));

// 1. Endpoint GET (Ambil Data)
app.get('/data', async (req, res) => {
    const semuaData = await Mahasiswa.findAll();
    res.json(semuaData);
});

// 2. Endpoint POST (Tambah Data)
app.post('/data', async (req, res) => {
    const baru = await Mahasiswa.create(req.body);
    res.json({ pesan: "Data berhasil masuk!", data: baru });
});

app.listen(3000, () => console.log('Server nyala di http://localhost:3000'));