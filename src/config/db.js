const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // diperlukan untuk koneksi ke Supabase
});

// Tes koneksi saat server start
pool.connect()
  .then((client) => {
    console.log('✅ Database terkoneksi ke PostgreSQL (Supabase)');
    client.release();
  })
  .catch((err) => {
    console.error('❌ Gagal koneksi database:', err.message);
  });

// Wrapper supaya gaya pemanggilan tetap mirip mysql2 (db.query(...))
// Otomatis convert placeholder '?' menjadi $1, $2, dst
const query = (text, params = []) => {
  let i = 0;
  const pgText = text.replace(/\?/g, () => `$${++i}`);
  return pool.query(pgText, params);
};

module.exports = { query, pool };