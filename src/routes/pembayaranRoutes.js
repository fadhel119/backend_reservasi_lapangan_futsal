const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');
const upload = require('../middlewares/uploadMiddleware');
const {
  uploadPembayaran,
  getStatusPembayaran,
  getPendingPembayaran,
  terimaPembayaran,
  tolakPembayaran,
} = require('../controllers/pembayaranController');

// Pelanggan
router.post('/', authMiddleware, upload.single('bukti_bayar'), uploadPembayaran);
router.get('/status/:id_reservasi', authMiddleware, getStatusPembayaran);

// Admin
router.get('/admin/pending', authMiddleware, adminMiddleware, getPendingPembayaran);
router.put('/admin/:id/terima', authMiddleware, adminMiddleware, terimaPembayaran);
router.put('/admin/:id/tolak', authMiddleware, adminMiddleware, tolakPembayaran);

module.exports = router;