const db = require('../config/db');

const UserModel = {
  findByUsername: async (username) => {
    const result = await db.query('SELECT * FROM "user" WHERE username = ?', [username]);
    return result.rows[0];
  },

  findById: async (id_user) => {
    const result = await db.query(
      'SELECT id_user, nama, username, role FROM "user" WHERE id_user = ?',
      [id_user]
    );
    return result.rows[0];
  },

  create: async (nama, username, hashedPassword) => {
    const result = await db.query(
      'INSERT INTO "user" (nama, username, password, role) VALUES (?, ?, ?, ?) RETURNING id_user',
      [nama, username, hashedPassword, 'admin']
    );
    return result.rows[0].id_user;
  },
};

module.exports = UserModel;