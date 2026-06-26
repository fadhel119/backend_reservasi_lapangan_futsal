const ReservasiModel = require('../models/reservasiModel');
const LapanganModel = require('../models/lapanganModel');
const checkBentrok = require('../utils/checkBentrok');

// Hitung total bayar berdasarkan durasi & harga per jam
const hitungTotalBayar = (jam_mulai, jam_selesai, harga_per_jam) => {
  const [hMulai, mMulai] = jam_mulai.split(':').map(Number);
  const [hSelesai, mSelesai] = jam_selesai.split(':').map(Number);

  const totalMenit = (hSelesai * 60 + mSelesai) - (hMulai * 60 + mMulai);
  const totalJam = totalMenit / 60;

  return totalJam * harga_per_jam;
};

// GET jadwal ketersediaan lapangan tertentu di tanggal tertentu
const getJadwal = async (req, res) => {
  try {
    const { id_lapangan, tanggal } = req.query;

    if (!id_lapangan || !tanggal) {
      return res.status(400).json({ message: 'id_lapangan dan tanggal wajib diisi' });
    }

    const jadwalTerisi = await ReservasiModel.getByJadwal(id_lapangan, tanggal);
    res.json(jadwalTerisi);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// PELANGGAN: buat reservasi baru
const createReservasi = async (req, res) => {
  try {
    const { id_lapangan, tanggal, jam_mulai, jam_selesai } = req.body;
    const id_pelanggan = req.user.id;

    if (!id_lapangan || !tanggal || !jam_mulai || !jam_selesai) {
      return res.status(400).json({ message: 'Semua field wajib diisi' });
    }

    // Validasi jam
    if (jam_mulai >= jam_selesai) {
      return res.status(400).json({ message: 'Jam selesai harus lebih besar dari jam mulai' });
    }

    // Cek lapangan ada & aktif
    const lapangan = await LapanganModel.findById(id_lapangan);
    if (!lapangan || lapangan.status !== 'aktif') {
      return res.status(404).json({ message: 'Lapangan tidak ditemukan atau tidak aktif' });
    }

    // Cek bentrok jadwal
    const bentrok = await checkBentrok(id_lapangan, tanggal, jam_mulai, jam_selesai);
    if (bentrok) {
      return res.status(409).json({ message: 'Jadwal yang dipilih sudah dipesan, silakan pilih jadwal lain' });
    }

    const total_bayar = hitungTotalBayar(jam_mulai, jam_selesai, lapangan.harga_per_jam);

    const id_reservasi = await ReservasiModel.create({
      id_pelanggan,
      id_lapangan,
      tanggal,
      jam_mulai,
      jam_selesai,
      total_bayar,
    });

    const detail = await ReservasiModel.findById(id_reservasi);

    res.status(201).json({ message: 'Reservasi berhasil dibuat', reservasi: detail });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// PELANGGAN: riwayat reservasi milik sendiri
const getRiwayatPelanggan = async (req, res) => {
  try {
    const data = await ReservasiModel.getByPelanggan(req.user.id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// PELANGGAN: detail satu reservasi (cek kepemilikan)
const getDetailReservasi = async (req, res) => {
  try {
    const data = await ReservasiModel.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: 'Reservasi tidak ditemukan' });
    }

    // Jika role pelanggan, pastikan ini miliknya sendiri
    if (req.user.role === 'pelanggan' && data.id_pelanggan !== req.user.id) {
      return res.status(403).json({ message: 'Akses ditolak' });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// PELANGGAN: batalkan reservasi sendiri (hanya jika masih 'menunggu')
const cancelReservasi = async (req, res) => {
  try {
    const data = await ReservasiModel.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: 'Reservasi tidak ditemukan' });
    }
    if (data.id_pelanggan !== req.user.id) {
      return res.status(403).json({ message: 'Akses ditolak' });
    }
    if (data.status !== 'menunggu') {
      return res.status(400).json({ message: 'Reservasi tidak dapat dibatalkan' });
    }

    await ReservasiModel.updateStatus(req.params.id, 'dibatalkan');
    res.json({ message: 'Reservasi berhasil dibatalkan' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: lihat semua reservasi
const getAllReservasi = async (req, res) => {
  try {
    const { tanggal, status } = req.query;
    const data = await ReservasiModel.filterByDateOrStatus({ tanggal, status });
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

// ADMIN: ubah status reservasi manual
const updateStatusReservasi = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatus = ['menunggu', 'disetujui', 'ditolak', 'dibatalkan'];

    if (!validStatus.includes(status)) {
      return res.status(400).json({ message: 'Status tidak valid' });
    }

    await ReservasiModel.updateStatus(req.params.id, status);
    res.json({ message: 'Status reservasi berhasil diperbarui' });
  } catch (error) {
    res.status(500).json({ message: 'Terjadi kesalahan server', error: error.message });
  }
};

module.exports = {
  getJadwal,
  createReservasi,
  getRiwayatPelanggan,
  getDetailReservasi,
  cancelReservasi,
  getAllReservasi,
  updateStatusReservasi,
};