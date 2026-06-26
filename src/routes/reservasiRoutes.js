const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');
const {
  getJadwal,
  createReservasi,
  getRiwayatPelanggan,
  getDetailReservasi,
  cancelReservasi,
  getAllReservasi,
  updateStatusReservasi,
} = require('../controllers/reservasiController');

// Public/pelanggan: lihat jadwal ketersediaan
router.get('/jadwal', getJadwal);

// Pelanggan (perlu login)
router.post('/', authMiddleware, createReservasi);
router.get('/riwayat', authMiddleware, getRiwayatPelanggan);
router.get('/:id', authMiddleware, getDetailReservasi);
router.put('/:id/batal', authMiddleware, cancelReservasi);

// Admin
router.get('/admin/all', authMiddleware, adminMiddleware, getAllReservasi);
router.put('/admin/:id/status', authMiddleware, adminMiddleware, updateStatusReservasi);

module.exports = router;