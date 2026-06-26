const db = require('../config/db');

const ReservasiModel = {
  create: async (data) => {
    const { id_pelanggan, id_lapangan, tanggal, jam_mulai, jam_selesai, total_bayar } = data;
    const [result] = await db.query(
      `INSERT INTO reservasi (id_pelanggan, id_lapangan, tanggal, jam_mulai, jam_selesai, total_bayar, status)
       VALUES (?, ?, ?, ?, ?, ?, 'menunggu')`,
      [id_pelanggan, id_lapangan, tanggal, jam_mulai, jam_selesai, total_bayar]
    );
    return result.insertId;
  },

  findById: async (id_reservasi) => {
    const [rows] = await db.query(
      `SELECT r.*, l.nama_lapangan, l.harga_per_jam, p.nama AS nama_pelanggan
       FROM reservasi r
       JOIN lapangan l ON r.id_lapangan = l.id_lapangan
       JOIN pelanggan p ON r.id_pelanggan = p.id_pelanggan
       WHERE r.id_reservasi = ?`,
      [id_reservasi]
    );
    return rows[0];
  },

  getByPelanggan: async (id_pelanggan) => {
    const [rows] = await db.query(
      `SELECT r.*, l.nama_lapangan, l.foto
       FROM reservasi r
       JOIN lapangan l ON r.id_lapangan = l.id_lapangan
       WHERE r.id_pelanggan = ?
       ORDER BY r.created_at DESC`,
      [id_pelanggan]
    );
    return rows;
  },

  getAll: async () => {
    const [rows] = await db.query(
      `SELECT r.*, l.nama_lapangan, p.nama AS nama_pelanggan, p.no_hp
       FROM reservasi r
       JOIN lapangan l ON r.id_lapangan = l.id_lapangan
       JOIN pelanggan p ON r.id_pelanggan = p.id_pelanggan
       ORDER BY r.created_at DESC`
    );
    return rows;
  },

  getByJadwal: async (id_lapangan, tanggal) => {
    const [rows] = await db.query(
      `SELECT id_reservasi, jam_mulai, jam_selesai, status
       FROM reservasi
       WHERE id_lapangan = ? AND tanggal = ? AND status IN ('menunggu', 'disetujui')`,
      [id_lapangan, tanggal]
    );
    return rows;
  },

  updateStatus: async (id_reservasi, status) => {
    await db.query('UPDATE reservasi SET status = ? WHERE id_reservasi = ?', [status, id_reservasi]);
  },

  filterByDateOrStatus: async ({ tanggal, status, id_pelanggan }) => {
    let query = `
      SELECT r.*, l.nama_lapangan, p.nama AS nama_pelanggan
      FROM reservasi r
      JOIN lapangan l ON r.id_lapangan = l.id_lapangan
      JOIN pelanggan p ON r.id_pelanggan = p.id_pelanggan
      WHERE 1=1
    `;
    const params = [];

    if (tanggal) {
      query += ' AND r.tanggal = ?';
      params.push(tanggal);
    }
    if (status) {
      query += ' AND r.status = ?';
      params.push(status);
    }
    if (id_pelanggan) {
      query += ' AND r.id_pelanggan = ?';
      params.push(id_pelanggan);
    }

    query += ' ORDER BY r.created_at DESC';

    const [rows] = await db.query(query, params);
    return rows;
  },

  countAll: async () => {
    const [rows] = await db.query('SELECT COUNT(*) as total FROM reservasi');
    return rows[0].total;
  },

  getLaporan: async (startDate, endDate) => {
    const [rows] = await db.query(
      `SELECT r.id_reservasi, r.tanggal, r.jam_mulai, r.jam_selesai, r.total_bayar, r.status,
              l.nama_lapangan, p.nama AS nama_pelanggan
       FROM reservasi r
       JOIN lapangan l ON r.id_lapangan = l.id_lapangan
       JOIN pelanggan p ON r.id_pelanggan = p.id_pelanggan
       WHERE r.tanggal BETWEEN ? AND ? AND r.status = 'disetujui'
       ORDER BY r.tanggal ASC`,
      [startDate, endDate]
    );
    return rows;
  },

  getPendapatan: async () => {
    const [rows] = await db.query(
      `SELECT SUM(total_bayar) as total_pendapatan FROM reservasi WHERE status = 'disetujui'`
    );
    return rows[0].total_pendapatan || 0;
  },
};

module.exports = ReservasiModel;