const LapanganModel = require('../models/lapanganModel');

// GET semua lapangan (untuk pelanggan, hanya yang aktif)
const getLapanganPublic = async (req, res) => {
  try {
    const data = await LapanganModel.getActive();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// GET semua lapangan (admin, termasuk nonaktif)
const getAllLapangan = async (req, res) => {
  try {
    const data = await LapanganModel.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// GET detail lapangan by id
const getLapanganById = async (req, res) => {
  try {
    const data = await LapanganModel.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: 'Lapangan tidak ditemukan' });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: tambah lapangan
const createLapangan = async (req, res) => {
  try {
    const { nama_lapangan, jenis_lapangan, deskripsi, harga_per_jam } = req.body;
    const foto = req.file ? req.file.filename : null;

    if (!nama_lapangan || !harga_per_jam) {
      return res.status(400).json({ message: 'Nama lapangan dan harga wajib diisi' });
    }

    const id_lapangan = await LapanganModel.create({
      nama_lapangan,
      jenis_lapangan,
      deskripsi,
      harga_per_jam,
      foto,
    });

    res.status(201).json({ message: 'Lapangan berhasil ditambahkan', id_lapangan });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: update lapangan
const updateLapangan = async (req, res) => {
  try {
    const { nama_lapangan, jenis_lapangan, deskripsi, harga_per_jam, status } = req.body;

    await LapanganModel.update(req.params.id, {
      nama_lapangan,
      jenis_lapangan,
      deskripsi,
      harga_per_jam,
      status,
    });

    if (req.file) {
      await LapanganModel.updateFoto(req.params.id, req.file.filename);
    }

    res.json({ message: 'Lapangan berhasil diperbarui' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: hapus lapangan
const deleteLapangan = async (req, res) => {
  try {
    await LapanganModel.delete(req.params.id);
    res.json({ message: 'Lapangan berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

module.exports = {
  getLapanganPublic,
  getAllLapangan,
  getLapanganById,
  createLapangan,
  updateLapangan,
  deleteLapangan,
};