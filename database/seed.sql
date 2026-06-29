-- Admin default (username: admin, password: admin123)
INSERT INTO "user" (nama, username, password, role) VALUES
('Admin Futsal', 'admin', '$2b$10$7kGdHghpVOteNtZG6OwdCeLnKvA6AmzDupaiOf/9DgHZO0xSZbDNG', 'admin');

-- Data lapangan dummy
INSERT INTO lapangan (nama_lapangan, jenis_lapangan, deskripsi, harga_per_jam, foto, status) VALUES
('Lapangan A', 'Rumput Sintetis', 'Lapangan indoor dengan rumput sintetis berkualitas', 100000, NULL, 'aktif'),
('Lapangan B', 'Vinyl', 'Lapangan indoor permukaan vinyl, cocok untuk pemain pemula', 80000, NULL, 'aktif'),
('Lapangan C', 'Semen', 'Lapangan outdoor permukaan semen', 60000, NULL, 'aktif');