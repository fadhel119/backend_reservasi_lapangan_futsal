const express = require('express');
const router = express.Router();
const { registerPelanggan, loginPelanggan, loginAdmin } = require('../controllers/authController');

router.post('/register', registerPelanggan);
router.post('/login', loginPelanggan);
router.post('/admin/login', loginAdmin);

module.exports = router;