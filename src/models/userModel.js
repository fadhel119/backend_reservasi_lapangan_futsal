const db = require('../config/db');

const UserModel = {
  findByUsername: async (username) => {
    const [rows] = await db.query('SELECT * FROM user WHERE username = ?', [username]);
    return rows[0];
  },

  findById: async (id_user) => {
    const [rows] = await db.query(
      'SELECT id_user, nama, username, role FROM user WHERE id_user = ?',
      [id_user]
    );
    return rows[0];
  },

  create: async (nama, username, hashedPassword) => {
    const [result] = await db.query(
      'INSERT INTO user (nama, username, password, role) VALUES (?, ?, ?, ?)',
      [nama, username, hashedPassword, 'admin']
    );
    return result.insertId;
  },
};

module.exports = UserModel;