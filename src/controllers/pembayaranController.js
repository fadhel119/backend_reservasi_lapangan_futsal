const PembayaranModel = require('../models/pembayaranModel');
const ReservasiModel = require('../models/reservasiModel');

// PELANGGAN: upload bukti pembayaran
const uploadPembayaran = async (req, res) => {
  try {
    const { id_reservasi } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Bukti pembayaran wajib diupload' });
    }

    const reservasi = await ReservasiModel.findById(id_reservasi);
    if (!reservasi) {
      return res.status(404).json({ message: 'Reservasi tidak ditemukan' });
    }
    if (reservasi.id_pelanggan !== req.user.id) {
      return res.status(403).json({ message: 'Akses ditolak' });
    }

    const existing = await PembayaranModel.findByReservasi(id_reservasi);
    const bukti_bayar = req.file.filename;

    if (existing) {
      // Upload ulang (misal sebelumnya ditolak)
      await PembayaranModel.updateBukti(existing.id_pembayaran, bukti_bayar);
    } else {
      await PembayaranModel.create(id_reservasi, bukti_bayar);
    }

    res.status(201).json({ message: 'Bukti pembayaran berhasil diupload, menunggu verifikasi admin' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// PELANGGAN: cek status pembayaran
const getStatusPembayaran = async (req, res) => {
  try {
    const data = await PembayaranModel.findByReservasi(req.params.id_reservasi);
    if (!data) {
      return res.status(404).json({ message: 'Belum ada pembayaran untuk reservasi ini' });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: lihat semua pembayaran yang menunggu verifikasi
const getPendingPembayaran = async (req, res) => {
  try {
    const data = await PembayaranModel.getAllPending();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: verifikasi pembayaran (terima)
const terimaPembayaran = async (req, res) => {
  try {
    const pembayaran = await PembayaranModel.findById(req.params.id);
    if (!pembayaran) {
      return res.status(404).json({ message: 'Pembayaran tidak ditemukan' });
    }

    await PembayaranModel.updateStatus(req.params.id, 'diterima');
    await ReservasiModel.updateStatus(pembayaran.id_reservasi, 'disetujui');

    res.json({ message: 'Pembayaran berhasil diverifikasi dan reservasi disetujui' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: tolak pembayaran
const tolakPembayaran = async (req, res) => {
  try {
    const pembayaran = await PembayaranModel.findById(req.params.id);
    if (!pembayaran) {
      return res.status(404).json({ message: 'Pembayaran tidak ditemukan' });
    }

    await PembayaranModel.updateStatus(req.params.id, 'ditolak');
    await ReservasiModel.updateStatus(pembayaran.id_reservasi, 'ditolak');

    res.json({ message: 'Pembayaran ditolak' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

module.exports = {
  uploadPembayaran,
  getStatusPembayaran,
  getPendingPembayaran,
  terimaPembayaran,
  tolakPembayaran,
};