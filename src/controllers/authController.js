const bcrypt = require('bcryptjs');
const UserModel = require('../models/userModel');
const PelangganModel = require('../models/pelangganModel');
const generateToken = require('../utils/generateToken');

// ===== REGISTER PELANGGAN =====
const registerPelanggan = async (req, res) => {
  try {
    const { nama, alamat, no_hp, email, password } = req.body;

    if (!nama || !no_hp || !email || !password) {
      return res.status(400).json({ message: 'Semua field wajib diisi' });
    }

    const existing = await PelangganModel.findByEmail(email);
    if (existing) {
      return res.status(400).json({ message: 'Email sudah terdaftar' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const id_pelanggan = await PelangganModel.create(nama, alamat, no_hp, email, hashedPassword);

    const token = generateToken({ id: id_pelanggan, role: 'pelanggan' });

    res.status(201).json({
      message: 'Registrasi berhasil',
      token,
      user: { id_pelanggan, nama, email, role: 'pelanggan' },
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ===== LOGIN PELANGGAN =====
const loginPelanggan = async (req, res) => {
  try {
    const { email, password } = req.body;

    const pelanggan = await PelangganModel.findByEmail(email);
    if (!pelanggan) {
      return res.status(401).json({ message: 'Email atau password salah' });
    }

    const isMatch = await bcrypt.compare(password, pelanggan.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Email atau password salah' });
    }

    const token = generateToken({ id: pelanggan.id_pelanggan, role: 'pelanggan' });

    res.json({
      message: 'Login berhasil',
      token,
      user: {
        id_pelanggan: pelanggan.id_pelanggan,
        nama: pelanggan.nama,
        email: pelanggan.email,
        role: 'pelanggan',
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ===== LOGIN ADMIN =====
const loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await UserModel.findByUsername(username);
    if (!user) {
      return res.status(401).json({ message: 'Username atau password salah' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Username atau password salah' });
    }

    const token = generateToken({ id: user.id_user, role: 'admin' });

    res.json({
      message: 'Login berhasil',
      token,
      user: { id_user: user.id_user, nama: user.nama, username: user.username, role: 'admin' },
    });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

module.exports = { registerPelanggan, loginPelanggan, loginAdmin };