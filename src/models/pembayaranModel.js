const db = require('../config/db');

const PembayaranModel = {
  create: async (id_reservasi, bukti_bayar, metode_bayar = 'transfer') => {
    const result = await db.query(
      `INSERT INTO pembayaran (id_reservasi, bukti_bayar, metode_bayar, status_verifikasi)
       VALUES (?, ?, ?, 'menunggu') RETURNING id_pembayaran`,
      [id_reservasi, bukti_bayar, metode_bayar]
    );
    return result.rows[0].id_pembayaran;
  },

  findByReservasi: async (id_reservasi) => {
    const result = await db.query('SELECT * FROM pembayaran WHERE id_reservasi = ?', [id_reservasi]);
    return result.rows[0];
  },

  findById: async (id_pembayaran) => {
    const result = await db.query(
      `SELECT pb.*, r.id_pelanggan, r.total_bayar
       FROM pembayaran pb
       JOIN reservasi r ON pb.id_reservasi = r.id_reservasi
       WHERE pb.id_pembayaran = ?`,
      [id_pembayaran]
    );
    return result.rows[0];
  },

  getAllPending: async () => {
    const result = await db.query(
      `SELECT pb.*, r.tanggal, r.jam_mulai, r.jam_selesai, r.total_bayar,
              p.nama AS nama_pelanggan, l.nama_lapangan
       FROM pembayaran pb
       JOIN reservasi r ON pb.id_reservasi = r.id_reservasi
       JOIN pelanggan p ON r.id_pelanggan = p.id_pelanggan
       JOIN lapangan l ON r.id_lapangan = l.id_lapangan
       WHERE pb.status_verifikasi = 'menunggu'
       ORDER BY pb.tanggal_bayar ASC`
    );
    return result.rows;
  },

  updateBukti: async (id_pembayaran, bukti_bayar) => {
    await db.query(
      `UPDATE pembayaran SET bukti_bayar = ?, status_verifikasi = 'menunggu' WHERE id_pembayaran = ?`,
      [bukti_bayar, id_pembayaran]
    );
  },

  updateStatus: async (id_pembayaran, status_verifikasi) => {
    await db.query(
      'UPDATE pembayaran SET status_verifikasi = ? WHERE id_pembayaran = ?',
      [status_verifikasi, id_pembayaran]
    );
  },
};

module.exports = PembayaranModel;