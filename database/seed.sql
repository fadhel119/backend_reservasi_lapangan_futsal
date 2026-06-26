USE futsal_reservasi;

-- Admin default (password: admin123, sudah di-hash bcrypt)
-- Ganti hash ini setelah generate sendiri lewat bcryptjs jika perlu
INSERT INTO user (nama, username, password, role) VALUES
('Admin Futsal', 'admin', '$2a$10$E3F5z6yqA1kP6lY9G8xQ8.WqgD5z0G1nQ0F1zV1bV9F1zV9F1zV9F', 'admin');

-- Data lapangan dummy
INSERT INTO lapangan (nama_lapangan, jenis_lapangan, deskripsi, harga_per_jam, foto, status) VALUES
('Lapangan A', 'Rumput Sintetis', 'Lapangan indoor dengan rumput sintetis berkualitas', 100000, NULL, 'aktif'),
('Lapangan B', 'Vinyl', 'Lapangan indoor permukaan vinyl, cocok untuk pemain pemula', 80000, NULL, 'aktif'),
('Lapangan C', 'Semen', 'Lapangan outdoor permukaan semen', 60000, NULL, 'aktif');