const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const lapanganRoutes = require('./routes/lapanganRoutes');
const reservasiRoutes = require('./routes/reservasiRoutes');
const pembayaranRoutes = require('./routes/pembayaranRoutes');
const laporanRoutes = require('./routes/laporanRoutes');

const app = express();

// Middlewares global
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static file untuk akses foto (lapangan & bukti pembayaran)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/lapangan', lapanganRoutes);
app.use('/api/reservasi', reservasiRoutes);
app.use('/api/pembayaran', pembayaranRoutes);
app.use('/api/laporan', laporanRoutes);

// Root check
app.get('/', (req, res) => {
  res.json({ message: 'API Sistem Reservasi Lapangan Futsal aktif' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Terjadi kesalahan pada server', error: err.message });
});

module.exports = app;