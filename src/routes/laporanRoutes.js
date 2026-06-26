const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');
const {
  getDashboardSummary,
  getLaporanTransaksi,
  exportLaporanPDF,
  exportLaporanExcel,
} = require('../controllers/laporanController');

router.get('/dashboard', authMiddleware, adminMiddleware, getDashboardSummary);
router.get('/transaksi', authMiddleware, adminMiddleware, getLaporanTransaksi);
router.get('/transaksi/export/pdf', authMiddleware, adminMiddleware, exportLaporanPDF);
router.get('/transaksi/export/excel', authMiddleware, adminMiddleware, exportLaporanExcel);

module.exports = router;