const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');
const upload = require('../middlewares/uploadMiddleware');
const {
  getLapanganPublic,
  getAllLapangan,
  getLapanganById,
  createLapangan,
  updateLapangan,
  deleteLapangan,
} = require('../controllers/lapanganController');

// Public (pelanggan tidak wajib login untuk lihat lapangan)
router.get('/', getLapanganPublic);
router.get('/:id', getLapanganById);

// Admin
router.get('/admin/all', authMiddleware, adminMiddleware, getAllLapangan);
router.post('/', authMiddleware, adminMiddleware, upload.single('foto'), createLapangan);
router.put('/:id', authMiddleware, adminMiddleware, upload.single('foto'), updateLapangan);
router.delete('/:id', authMiddleware, adminMiddleware, deleteLapangan);

module.exports = router;