-- =======================
-- TABEL USER (ADMIN)
-- =======================
CREATE TABLE IF NOT EXISTS "user" (
    id_user SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(10) NOT NULL DEFAULT 'admin' CHECK (role IN ('admin')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =======================
-- TABEL PELANGGAN
-- =======================
CREATE TABLE IF NOT EXISTS pelanggan (
    id_pelanggan SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    alamat TEXT,
    no_hp VARCHAR(20) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =======================
-- TABEL LAPANGAN
-- =======================
CREATE TABLE IF NOT EXISTS lapangan (
    id_lapangan SERIAL PRIMARY KEY,
    nama_lapangan VARCHAR(100) NOT NULL,
    jenis_lapangan VARCHAR(50),
    deskripsi TEXT,
    harga_per_jam REAL NOT NULL,
    foto VARCHAR(500),
    status VARCHAR(10) NOT NULL DEFAULT 'aktif' CHECK (status IN ('aktif', 'nonaktif')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =======================
-- TABEL RESERVASI
-- =======================
CREATE TABLE IF NOT EXISTS reservasi (
    id_reservasi SERIAL PRIMARY KEY,
    id_pelanggan INT NOT NULL REFERENCES pelanggan(id_pelanggan) ON DELETE CASCADE,
    id_lapangan INT NOT NULL REFERENCES lapangan(id_lapangan) ON DELETE CASCADE,
    tanggal DATE NOT NULL,
    jam_mulai TIME NOT NULL,
    jam_selesai TIME NOT NULL,
    total_bayar REAL NOT NULL,
    status VARCHAR(15) NOT NULL DEFAULT 'menunggu' CHECK (status IN ('menunggu', 'disetujui', 'ditolak', 'dibatalkan')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- =======================
-- TABEL PEMBAYARAN
-- =======================
CREATE TABLE IF NOT EXISTS pembayaran (
    id_pembayaran SERIAL PRIMARY KEY,
    id_reservasi INT NOT NULL REFERENCES reservasi(id_reservasi) ON DELETE CASCADE,
    tanggal_bayar TIMESTAMP NOT NULL DEFAULT NOW(),
    metode_bayar VARCHAR(50) NOT NULL DEFAULT 'transfer',
    bukti_bayar VARCHAR(500),
    status_verifikasi VARCHAR(15) NOT NULL DEFAULT 'menunggu' CHECK (status_verifikasi IN ('menunggu', 'diterima', 'ditolak'))
);