const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const adminMiddleware = require('../middlewares/adminMiddleware');
const {
  getProfil,
  updateProfil,
  updatePassword,
  getAllPelanggan,
  searchPelanggan,
  deletePelanggan,
} = require('../controllers/userController');

// Pelanggan (perlu login)
router.get('/profil', authMiddleware, getProfil);
router.put('/profil', authMiddleware, updateProfil);
router.put('/profil/password', authMiddleware, updatePassword);

// Admin
router.get('/admin/pelanggan', authMiddleware, adminMiddleware, getAllPelanggan);
router.get('/admin/pelanggan/search', authMiddleware, adminMiddleware, searchPelanggan);
router.delete('/admin/pelanggan/:id', authMiddleware, adminMiddleware, deletePelanggan);

module.exports = router;