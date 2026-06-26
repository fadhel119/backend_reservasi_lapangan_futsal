const bcrypt = require('bcryptjs');
const PelangganModel = require('../models/pelangganModel');

// GET profil pelanggan yang sedang login
const getProfil = async (req, res) => {
  try {
    const pelanggan = await PelangganModel.findById(req.user.id);
    if (!pelanggan) {
      return res.status(404).json({ message: 'Data tidak ditemukan' });
    }
    res.json(pelanggan);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// UPDATE profil (nama, no_hp)
const updateProfil = async (req, res) => {
  try {
    const { nama, no_hp } = req.body;
    await PelangganModel.update(req.user.id, nama, no_hp);
    res.json({ message: 'Profil berhasil diperbarui' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// UPDATE password
const updatePassword = async (req, res) => {
  try {
    const { password_lama, password_baru } = req.body;
    const pelanggan = await PelangganModel.findByEmail(req.user.email || '');

    const dataLengkap = await PelangganModel.findById(req.user.id);
    const [rows] = [dataLengkap];

    // Ambil ulang dengan password (karena findById tidak include password)
    const db = require('../config/db');
    const [result] = await db.query('SELECT password FROM pelanggan WHERE id_pelanggan = ?', [req.user.id]);

    const isMatch = await bcrypt.compare(password_lama, result[0].password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Password lama tidak sesuai' });
    }

    const hashedPassword = await bcrypt.hash(password_baru, 10);
    await PelangganModel.updatePassword(req.user.id, hashedPassword);

    res.json({ message: 'Password berhasil diperbarui' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: lihat semua pelanggan
const getAllPelanggan = async (req, res) => {
  try {
    const data = await PelangganModel.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: cari pelanggan
const searchPelanggan = async (req, res) => {
  try {
    const { keyword } = req.query;
    const data = await PelangganModel.search(keyword || '');
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: hapus pelanggan
const deletePelanggan = async (req, res) => {
  try {
    await PelangganModel.delete(req.params.id);
    res.json({ message: 'Akun pelanggan berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

module.exports = {
  getProfil,
  updateProfil,
  updatePassword,
  getAllPelanggan,
  searchPelanggan,
  deletePelanggan,
};