const db = require('../config/db');

const LapanganModel = {
  getAll: async () => {
    const result = await db.query('SELECT * FROM lapangan ORDER BY id_lapangan ASC');
    return result.rows;
  },

  getActive: async () => {
    const result = await db.query("SELECT * FROM lapangan WHERE status = 'aktif'");
    return result.rows;
  },

  findById: async (id_lapangan) => {
    const result = await db.query('SELECT * FROM lapangan WHERE id_lapangan = ?', [id_lapangan]);
    return result.rows[0];
  },

  create: async (data) => {
    const { nama_lapangan, jenis_lapangan, deskripsi, harga_per_jam, foto } = data;
    const result = await db.query(
      `INSERT INTO lapangan (nama_lapangan, jenis_lapangan, deskripsi, harga_per_jam, foto, status)
       VALUES (?, ?, ?, ?, ?, 'aktif') RETURNING id_lapangan`,
      [nama_lapangan, jenis_lapangan, deskripsi, harga_per_jam, foto]
    );
    return result.rows[0].id_lapangan;
  },

  update: async (id_lapangan, data) => {
    const { nama_lapangan, jenis_lapangan, deskripsi, harga_per_jam, status } = data;
    await db.query(
      `UPDATE lapangan SET nama_lapangan = ?, jenis_lapangan = ?, deskripsi = ?, harga_per_jam = ?, status = ?
       WHERE id_lapangan = ?`,
      [nama_lapangan, jenis_lapangan, deskripsi, harga_per_jam, status, id_lapangan]
    );
  },

  updateFoto: async (id_lapangan, foto) => {
    await db.query('UPDATE lapangan SET foto = ? WHERE id_lapangan = ?', [foto, id_lapangan]);
  },

  delete: async (id_lapangan) => {
    await db.query('DELETE FROM lapangan WHERE id_lapangan = ?', [id_lapangan]);
  },

  countAll: async () => {
    const result = await db.query('SELECT COUNT(*) as total FROM lapangan');
    return Number(result.rows[0].total);
  },
};

module.exports = LapanganModel;