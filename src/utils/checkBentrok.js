const db = require('../config/db');

/**
 * Cek apakah jadwal yang diminta bentrok dengan reservasi lain
 * yang statusnya masih 'menunggu' atau 'disetujui'
 */
const checkBentrok = async (id_lapangan, tanggal, jam_mulai, jam_selesai, id_reservasi_exclude = null) => {
  let query = `
    SELECT * FROM reservasi
    WHERE id_lapangan = ?
      AND tanggal = ?
      AND status IN ('menunggu', 'disetujui')
      AND (
        (jam_mulai < ? AND jam_selesai > ?) OR
        (jam_mulai < ? AND jam_selesai > ?) OR
        (jam_mulai >= ? AND jam_selesai <= ?)
      )
  `;
  const params = [
    id_lapangan,
    tanggal,
    jam_selesai, jam_mulai,
    jam_mulai, jam_mulai,
    jam_mulai, jam_selesai,
  ];

  if (id_reservasi_exclude) {
    query += ' AND id_reservasi != ?';
    params.push(id_reservasi_exclude);
  }

  const result = await db.query(query, params);
  return result.rows.length > 0; // true = bentrok
};

module.exports = checkBentrok;