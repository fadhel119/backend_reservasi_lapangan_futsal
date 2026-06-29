const db = require('../config/db');

const PelangganModel = {
  findByEmail: async (email) => {
    const result = await db.query('SELECT * FROM pelanggan WHERE email = ?', [email]);
    return result.rows[0];
  },

  findById: async (id_pelanggan) => {
    const result = await db.query(
      'SELECT id_pelanggan, nama, alamat, no_hp, email, created_at FROM pelanggan WHERE id_pelanggan = ?',
      [id_pelanggan]
    );
    return result.rows[0];
  },

  create: async (nama, alamat, no_hp, email, hashedPassword) => {
    const result = await db.query(
      'INSERT INTO pelanggan (nama, alamat, no_hp, email, password) VALUES (?, ?, ?, ?, ?) RETURNING id_pelanggan',
      [nama, alamat, no_hp, email, hashedPassword]
    );
    return result.rows[0].id_pelanggan;
  },

  update: async (id_pelanggan, nama, no_hp) => {
    await db.query(
      'UPDATE pelanggan SET nama = ?, no_hp = ? WHERE id_pelanggan = ?',
      [nama, no_hp, id_pelanggan]
    );
  },

  updatePassword: async (id_pelanggan, hashedPassword) => {
    await db.query(
      'UPDATE pelanggan SET password = ? WHERE id_pelanggan = ?',
      [hashedPassword, id_pelanggan]
    );
  },

  getAll: async () => {
    const result = await db.query(
      'SELECT id_pelanggan, nama, alamat, no_hp, email, created_at FROM pelanggan ORDER BY created_at DESC'
    );
    return result.rows;
  },

  search: async (keyword) => {
    const result = await db.query(
      `SELECT id_pelanggan, nama, alamat, no_hp, email FROM pelanggan 
       WHERE nama ILIKE ? OR email ILIKE ?`,
      [`%${keyword}%`, `%${keyword}%`]
    );
    return result.rows;
  },

  delete: async (id_pelanggan) => {
    await db.query('DELETE FROM pelanggan WHERE id_pelanggan = ?', [id_pelanggan]);
  },

  countAll: async () => {
    const result = await db.query('SELECT COUNT(*) as total FROM pelanggan');
    return Number(result.rows[0].total);
  },
};

module.exports = PelangganModel;